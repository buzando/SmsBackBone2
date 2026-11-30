using Azure.Identity;
using Contract.Other;
using Contract.Request;
using Contract.Response;
using Contract.WebHooks;
using Microsoft.EntityFrameworkCore;
using Modal;
using Modal.Model.Model;
using Newtonsoft.Json.Linq;
using System;
using System.Collections.Generic;
using System.Linq;
using System.ServiceModel.Channels;
using System.Text;
using System.Threading.Tasks;

namespace Business
{
    public class MessageManager
    {
        public string SendMessage(SendTestSmsRequest smsRequestDto)
        {
            var clientacces = new ClientAccess();

            if (smsRequestDto.To == null || smsRequestDto.To.Count == 0)
                return "Debe indicar al menos un destinatario.";

            if (string.IsNullOrWhiteSpace(smsRequestDto.Message) && smsRequestDto.TemplateId == null)
                return "Debe escribir un mensaje o seleccionar una plantilla.";

            if (!smsRequestDto.Room.HasValue || smsRequestDto.Room.Value <= 0)
                return "La sala seleccionada no es válida.";

            var isShort = string.Equals(smsRequestDto.SmsType, "short", StringComparison.OrdinalIgnoreCase);
            var senderType = isShort ? "shortcode" : "longcode";
            var encoding = (isShort && smsRequestDto.Flash == true) ? 1 : 0;

            using (var context = new Entities())
            {
                var roomId = smsRequestDto.Room.Value;
                var room = context.Rooms.FirstOrDefault(r => r.id == roomId);
                if (room == null)
                    return "La sala seleccionada no existe.";

                int qtyToSend = smsRequestDto.To.Count;

                if (room.credits < qtyToSend)
                    return "La sala no tiene créditos totales suficientes para enviar SMS.";

                if (isShort)
                {
                    if (room.short_sms < qtyToSend)
                        return "La sala no tiene créditos suficientes para enviar SMS cortos.";
                }
                else
                {
                    if (room.long_sms < qtyToSend)
                        return "La sala no tiene créditos suficientes para enviar SMS largos.";
                }

                clientacces = context.Client_Access.FirstOrDefault(ca => ca.client_id == smsRequestDto.ClientID);
                if (clientacces == null)
                    return "El cliente no tiene acceso configurado para el envío.";

                try
                {
                    var api = new ApiBackBoneManager();

                    var pssw = ClientAccessManager.Decrypt(clientacces.password);
                    var loginResponse = api.LoginResponse(clientacces.username, pssw);
                    if (loginResponse == null || loginResponse.Result.token == null)
                        return "No se pudo autenticar con el proveedor de SMS.";

                    var token = loginResponse.Result.token;

                    var credits = api.GetOwnCredit(token).GetAwaiter().GetResult();
                    int backboneCredits = JObject.Parse(credits)["credit"].Value<int>();
                    if (backboneCredits == 0)
                        return "No hay créditos disponibles en el proveedor de SMS.";

                    string finalMessage = smsRequestDto.Message;
                    if (string.IsNullOrWhiteSpace(finalMessage) && smsRequestDto.TemplateId.HasValue)
                    {
                        var template = context.Template.FirstOrDefault(t => t.Id == smsRequestDto.TemplateId.Value);
                        if (template == null)
                            return "La plantilla seleccionada no existe.";

                        finalMessage = template.Message;
                    }
                    finalMessage = finalMessage
    .Replace('\u00A0', ' ')
    .Replace('\u2007', ' ')
    .Replace('\u202F', ' ');
                    var messagesToSend = smsRequestDto.To.Select(to => new MessageToSend
                    {
                        text = finalMessage,
                        phoneNumber = to,
                        registryClient = "",
                        encoding = encoding,
                        senderType = senderType
                    }).ToList();

                    var sendResults = api.SendMessagesAsync(messagesToSend, token).GetAwaiter().GetResult();


                    foreach (var result in sendResults)
                    {
                        var testMessage = new Modal.Model.Model.TestMessage
                        {
                            CreatedAt = DateTime.Now,
                            FromNumber = senderType,
                            Message = finalMessage,
                            Status = result.status.ToString(),
                            TemplateId = smsRequestDto.TemplateId,
                            ToNumber = result.phoneNumber,
                            UserId = smsRequestDto.UserID,
                            IdBackBone = result.id,
                            RoomId = smsRequestDto.Room,
                            Concatenated = smsRequestDto.Concatenate,
                            SpecialCharacters = smsRequestDto.SpecialCharacter
                        };

                        context.TestMessage.Add(testMessage);
                    }

                    if (isShort)
                        room.short_sms -= qtyToSend;
                    else
                        room.long_sms -= qtyToSend;

                    room.credits -= qtyToSend;

                    if (room.credits < 0)
                        room.credits = 0;

                    context.SaveChanges();

                    return "OK";
                }
                catch (Exception ex)
                {
                    return "Error al enviar el SMS de prueba: " + ex.Message;
                }
            }
        }

        public List<BackboneSendMessageResult> SendExternalMessage(SendTestSmsRequest smsRequestDto)
        {
            var clientacces = new ClientAccess();

            if (smsRequestDto.To == null || smsRequestDto.To.Count == 0)
                throw new Exception("Debe indicar al menos un destinatario.");

            if (string.IsNullOrWhiteSpace(smsRequestDto.Message) && smsRequestDto.TemplateId == null)
                throw new Exception("Debe escribir un mensaje o seleccionar una plantilla.");

            if (!smsRequestDto.Room.HasValue || smsRequestDto.Room.Value <= 0)
                throw new Exception("La sala seleccionada no es válida.");

            var isShort = string.Equals(smsRequestDto.SmsType, "short", StringComparison.OrdinalIgnoreCase);
            var senderType = isShort ? "shortcode" : "longcode";
            var encoding = (isShort && smsRequestDto.Flash == true) ? 1 : 0;

            using (var context = new Entities())
            {
                var roomId = smsRequestDto.Room.Value;
                var room = context.Rooms.FirstOrDefault(r => r.id == roomId);

                if (room == null)
                    throw new Exception("La sala seleccionada no existe.");

                int qtyToSend = smsRequestDto.To.Count;

                if (room.credits < qtyToSend)
                    throw new Exception("La sala no tiene créditos totales suficientes para enviar SMS.");

                if (isShort)
                {
                    if (room.short_sms < qtyToSend)
                        throw new Exception("La sala no tiene créditos suficientes para enviar SMS cortos.");
                }
                else
                {
                    if (room.long_sms < qtyToSend)
                        throw new Exception("La sala no tiene créditos suficientes para enviar SMS largos.");
                }

                clientacces = context.Client_Access.FirstOrDefault(ca => ca.client_id == smsRequestDto.ClientID);

                if (clientacces == null)
                    throw new Exception("El cliente no tiene acceso configurado para el envío.");

                var api = new ApiBackBoneManager();

                var pssw = ClientAccessManager.Decrypt(clientacces.password);
                var loginResponse = api.LoginResponse(clientacces.username, pssw);

                if (loginResponse == null || loginResponse.Result == null || loginResponse.Result.token == null)
                    throw new Exception("No se pudo autenticar con el proveedor de SMS.");

                var token = loginResponse.Result.token;

                var credits = api.GetOwnCredit(token).GetAwaiter().GetResult();
                int backboneCredits = JObject.Parse(credits)["credit"].Value<int>();

                if (backboneCredits == 0)
                    throw new Exception("No hay créditos disponibles en el proveedor de SMS.");

                string finalMessage = smsRequestDto.Message;

                if (string.IsNullOrWhiteSpace(finalMessage) && smsRequestDto.TemplateId.HasValue)
                {
                    var template = context.Template.FirstOrDefault(t => t.Id == smsRequestDto.TemplateId.Value);

                    if (template == null)
                        throw new Exception("La plantilla seleccionada no existe.");

                    finalMessage = template.Message;
                }

                finalMessage = finalMessage
                    .Replace('\u00A0', ' ')
                    .Replace('\u2007', ' ')
                    .Replace('\u202F', ' ');

                var messagesToSend = smsRequestDto.To.Select(to => new MessageToSend
                {
                    text = finalMessage,
                    phoneNumber = to,
                    registryClient = "",
                    encoding = encoding,
                    senderType = senderType
                }).ToList();

                var sendResults = api.SendMessagesAsync(messagesToSend, token)
                    .GetAwaiter()
                    .GetResult();

                if (sendResults == null || !sendResults.Any())
                    throw new Exception("Backbone no regresó resultados del envío.");

                if (isShort)
                    room.short_sms -= qtyToSend;
                else
                    room.long_sms -= qtyToSend;

                room.credits -= qtyToSend;

                if (room.credits < 0)
                    room.credits = 0;

                context.SaveChanges();

                return sendResults.Select(x => new BackboneSendMessageResult
                {
                    Id = x.id,
                    PhoneNumber = x.phoneNumber,
                    Status = x.status,
                    RegistryClient = x.registryClient,
                    Text = x.text
                }).ToList();
            }
        }


        public List<SmsDto> SendListMessage(List<SmsRequestDto> smsRequestDto)
        {
            //Proceso lista SMS
            var list = new List<SmsDto>();

            foreach (var sms in smsRequestDto)
            {
                list.Add(new SmsDto
                {
                    id = "1",
                    phoneNumber = sms.phoneNumber,
                    text = sms.text,
                    registryClient = sms.registryClient,
                    status = 0
                });
            }

            return list;

        }

        public SmsDto GetMessage(string id)
        {
            //Proceso SMS

            return new SmsDto
            {
                id = "1",
                phoneNumber = "5541021548",
                text = "Hola Mundo",
                registryClient = "0001",
                status = 0
            };

        }

        public async Task<bool> ProcessStatusAsync(WebhookStatusDto dto)
        {
            if (dto == null || string.IsNullOrWhiteSpace(dto.Id))
                return false;

            using var ctx = new Entities();

            var send = await ctx.CampaignContactScheduleSend
                                .FirstOrDefaultAsync(s => s.IdBackBone == dto.Id);

            if (send == null)
            {
                var test = await ctx.TestMessage.FirstOrDefaultAsync(t => t.IdBackBone == dto.Id);
                if (test != null)
                {
                    test.Status = dto.Status.ToString(); 
                    await ctx.SaveChangesAsync();
                    return true;
                }
                return false;
            }

            send.Status = dto.Status.ToString();                 
     

            if (dto.IsCharged)
            {
                var campaign = await ctx.Campaigns.FirstOrDefaultAsync(c => c.Id == send.CampaignId);
                if (campaign != null)
                {
                    var room = await ctx.Rooms.FirstOrDefaultAsync(r => r.id == campaign.RoomId);
                    if (room != null)
                    {
                        if (campaign.NumberType == 1)
                            room.short_sms = Math.Max(0, room.short_sms - 1);
                        else if (campaign.NumberType == 2)
                            room.long_sms = Math.Max(0, room.long_sms - 1);
                    }
                }
            }

            await ctx.SaveChangesAsync();
            return true;
        }
        public async Task<bool> ProcessResponseAsync(WebhookResponseDto dto)
        {
            if (dto == null)
                return false;

            using var ctx = new Entities();

            var send = await ctx.CampaignContactScheduleSend
                                .FirstOrDefaultAsync(s => s.IdBackBone == dto.UserRef);

            if (send == null)
            {
                var test = await ctx.TestMessage.FirstOrDefaultAsync(t => t.IdBackBone == dto.UserRef);
                if (test != null)
                {
                    test.ResponseMessage = dto.Text; 
                    await ctx.SaveChangesAsync();
                    return true;
                }
                return false;
            }

            send.ResponseMessage = dto.Text;
            await ctx.SaveChangesAsync();

            return true;
        }

    }
}
