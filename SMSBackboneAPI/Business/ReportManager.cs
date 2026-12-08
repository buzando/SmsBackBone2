using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Contract;
using Contract.Request;
using Contract.Response;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using Modal;

namespace Business
{
    public class ReportManager
    {
        public ReportGlobalResponse GetSmsReport(ReportRequest request, bool Complete = false)
        {
            var results = new ReportGlobalResponse();

            using (var ctx = new Entities())
            {
                var dbConnection = ctx.Database.GetDbConnection();
                using (var connection = new SqlConnection(dbConnection.ConnectionString))
                {
                    using (var command = new SqlCommand("sp_getGlobalReport", connection))
                    {
                        var total = Common.ConfigurationManagerJson("TotalPaginas");
                        command.CommandType = CommandType.StoredProcedure;

                        command.Parameters.AddWithValue("@RoomId", request.RoomId);
                        command.Parameters.AddWithValue("@StartDate", request.StartDate ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@EndDate", request.EndDate ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@PageNumber", request.Page > 0 ? request.Page : 1);
                        command.Parameters.AddWithValue("@PageSize", total);
                        command.Parameters.AddWithValue("@Export", Complete);
                        command.Parameters.AddWithValue(
    "@CampaignIds",
    request.CampaignIds != null && request.CampaignIds.Any()
        ? string.Join(",", request.CampaignIds)
        : (object)DBNull.Value
);

                        command.Parameters.AddWithValue(
                            "@UserIds",
                            request.UserIds != null && request.UserIds.Any()
                                ? string.Join(",", request.UserIds)
                                : (object)DBNull.Value
                        );
                        connection.Open();

                        using (var reader = command.ExecuteReader())
                        {
                            int totalCount = 0;
                            if (reader.Read())
                            {
                                results.TotalCount = reader.GetInt32(reader.GetOrdinal("TotalCount"));

                                results.TotalXPage = int.Parse(total);
                                results.reportGlobalResponseLists = new List<ReportGlobalResponseList>();

                                if (Complete)
                                {
                                    results.reportGlobalResponseLists.Add(new ReportGlobalResponseList
                                    {
                                        Date = reader.GetDateTime(reader.GetOrdinal("Date")),
                                        Phone = reader.GetString(reader.GetOrdinal("Phone")),
                                        CP = reader.IsDBNull(reader.GetOrdinal("CP")) ? null : reader.GetString(reader.GetOrdinal("CP")),
                                        Room = reader.GetString(reader.GetOrdinal("Room")),
                                        Campaign = reader.GetString(reader.GetOrdinal("Campaign")),
                                        CampaignId = reader.GetInt32(reader.GetOrdinal("CampaignId")),
                                        User = reader.GetString(reader.GetOrdinal("User")),
                                        MessageId = reader.GetInt32(reader.GetOrdinal("MessageId")),
                                        Message = reader.GetString(reader.GetOrdinal("Message")),
                                        Status = ConvertDeliveryStatus(reader.GetString(reader.GetOrdinal("Status"))),
                                        ReceivedAt = reader.GetDateTime(reader.GetOrdinal("ReceivedAt")),
                                        Cost = reader.GetString(reader.GetOrdinal("Cost")),
                                        Type = reader.GetString(reader.GetOrdinal("Type")),
                                        Concatenated = reader.GetBoolean(reader.GetOrdinal("Concatenated")),
                                        CantidadCaracteres = reader.IsDBNull(reader.GetOrdinal("CantidadCaracteres")) ? null : reader.GetInt32(reader.GetOrdinal("CantidadCaracteres")),
                                    });
                                }

                                while (reader.Read())
                                {
                                    results.reportGlobalResponseLists.Add(new ReportGlobalResponseList
                                    {
                                        Date = reader.GetDateTime(reader.GetOrdinal("Date")),
                                        Phone = reader.GetString(reader.GetOrdinal("Phone")),
                                        CP = reader.IsDBNull(reader.GetOrdinal("CP")) ? null : reader.GetString(reader.GetOrdinal("CP")),
                                        Room = reader.GetString(reader.GetOrdinal("Room")),
                                        Campaign = reader.GetString(reader.GetOrdinal("Campaign")),
                                        CampaignId = reader.GetInt32(reader.GetOrdinal("CampaignId")),
                                        User = reader.GetString(reader.GetOrdinal("User")),
                                        MessageId = reader.GetInt32(reader.GetOrdinal("MessageId")),
                                        Message = reader.GetString(reader.GetOrdinal("Message")),
                                        Status = ConvertDeliveryStatus(reader.GetString(reader.GetOrdinal("Status"))),
                                        ReceivedAt = reader.GetDateTime(reader.GetOrdinal("ReceivedAt")),
                                        Cost = reader.GetString(reader.GetOrdinal("Cost")),
                                        Type = reader.GetString(reader.GetOrdinal("Type")),
                                        Concatenated = reader.GetBoolean(reader.GetOrdinal("Concatenated")),
                                        CantidadCaracteres = reader.IsDBNull(reader.GetOrdinal("CantidadCaracteres")) ? null : reader.GetInt32(reader.GetOrdinal("CantidadCaracteres")),
                                    });
                                }
                            }

                        }
                    }
                }
            }
            return results;
        }

        public ReportDeliveryResponse GetSmsReportSend(ReportRequest request, bool Complete = false)
        {
            var results = new ReportDeliveryResponse();

            using (var ctx = new Entities())
            {
                var connection = (SqlConnection)ctx.Database.GetDbConnection();

                // Normalizar tipo
                switch (request.ReportType)
                {
                    case "Mensajes entrantes": request.ReportType = "entrantes"; break;
                    case "Mensajes enviados": request.ReportType = "enviados"; break;
                    case "Mensajes no enviados": request.ReportType = "noenviados"; break;
                    case "Mensajes rechazados": request.ReportType = "rechazados"; break;
                }

                var total = Common.ConfigurationManagerJson("TotalPaginas");

                using (var command = new SqlCommand("sp_getSmsDeliveryReport", connection))
                {
                    command.CommandType = CommandType.StoredProcedure;

                    command.Parameters.AddWithValue("@StartDate", request.StartDate ?? (object)DBNull.Value);
                    command.Parameters.AddWithValue("@EndDate", request.EndDate ?? (object)DBNull.Value);
                    command.Parameters.AddWithValue("@RoomId", request.RoomId);
                    command.Parameters.AddWithValue("@ReportType", request.ReportType ?? (object)DBNull.Value);
                    command.Parameters.AddWithValue("@UserIds",
                        (request.UserIds == null || request.UserIds.Count == 0) ? (object)DBNull.Value : string.Join(",", request.UserIds));
                    command.Parameters.AddWithValue("@CampaignIds",
                        (request.CampaignIds == null || request.CampaignIds.Count == 0) ? (object)DBNull.Value : string.Join(",", request.CampaignIds));
                    command.Parameters.AddWithValue("@PageNumber", request.Page > 0 ? request.Page : 1);
                    command.Parameters.AddWithValue("@PageSize", total);
                    command.Parameters.AddWithValue("@Export", Complete); // 👈 nuevo parámetro

                    if (connection.State != ConnectionState.Open)
                        connection.Open();

                    using (var reader = command.ExecuteReader())
                    {
                        if (reader.Read())
                        {
                            results.TotalCount = reader.GetInt32(reader.GetOrdinal("TotalCount"));
                            results.TotalXPage = int.Parse(total);
                        }

                        if (reader.NextResult())
                        {
                            results.ReportDeliveryList = new List<ReportDeliveryList>();

                            if (reader.Read())
                            {
                                if (Complete)
                                {
                                    results.ReportDeliveryList.Add(new ReportDeliveryList
                                    {
                                        MessageId = reader.GetInt32(reader.GetOrdinal("MessageId")),
                                        Message = reader.GetString(reader.GetOrdinal("Message")),
                                        CampaignName = reader.GetString(reader.GetOrdinal("CampaignName")),
                                        CampaignId = reader.GetInt32(reader.GetOrdinal("CampaignId")),
                                        UserName = reader.GetString(reader.GetOrdinal("UserName")),
                                        RoomName = reader.GetString(reader.GetOrdinal("RoomName")),
                                        PhoneNumber = reader.GetString(reader.GetOrdinal("PhoneNumber")),
                                        CP = reader.IsDBNull(reader.GetOrdinal("CP")) ? null : reader.GetString(reader.GetOrdinal("CP")),
                                        Status = reader.GetString(reader.GetOrdinal("Status")),
                                        ResponseMessage = reader.IsDBNull(reader.GetOrdinal("ResponseMessage")) ? null : reader.GetString(reader.GetOrdinal("ResponseMessage")),
                                        SentAt = reader.IsDBNull(reader.GetOrdinal("SentAt")) ? (DateTime?)null : reader.GetDateTime(reader.GetOrdinal("SentAt")),
                                        UserId = reader.GetInt32(reader.GetOrdinal("UserId")),
                                    });
                                }

                                while (reader.Read())
                                {
                                    results.ReportDeliveryList.Add(new ReportDeliveryList
                                    {
                                        MessageId = reader.GetInt32(reader.GetOrdinal("MessageId")),
                                        Message = reader.GetString(reader.GetOrdinal("Message")),
                                        CampaignName = reader.GetString(reader.GetOrdinal("CampaignName")),
                                        CampaignId = reader.GetInt32(reader.GetOrdinal("CampaignId")),
                                        UserName = reader.GetString(reader.GetOrdinal("UserName")),
                                        RoomName = reader.GetString(reader.GetOrdinal("RoomName")),
                                        PhoneNumber = reader.GetString(reader.GetOrdinal("PhoneNumber")),
                                        CP = reader.IsDBNull(reader.GetOrdinal("CP")) ? null : reader.GetString(reader.GetOrdinal("CP")),
                                        Status = ConvertDeliveryStatus(reader.GetString(reader.GetOrdinal("Status"))),
                                        ResponseMessage = reader.IsDBNull(reader.GetOrdinal("ResponseMessage")) ? null : reader.GetString(reader.GetOrdinal("ResponseMessage")),
                                        SentAt = reader.IsDBNull(reader.GetOrdinal("SentAt")) ? (DateTime?)null : reader.GetDateTime(reader.GetOrdinal("SentAt")),
                                        UserId = reader.GetInt32(reader.GetOrdinal("UserId")),
                                    });
                                }
                            }
                        }
                    }
                }
            }

            return results;
        }

        /// <summary>
        /// Obtiene el reporte paginado (o completo para exportación) de mensajes de prueba (TestMessage)
        /// junto con el nombre de usuario y correo del remitente.
        /// </summary>
        public TestSmsReportResponse GetTestSmsReport(TestSmsReportRequest request, bool complete = false)
        {
            var pageSizeRaw = Common.ConfigurationManagerJson("TotalPaginas");
            int pageSize = int.TryParse(pageSizeRaw, out var parsedSize) && parsedSize > 0 ? parsedSize : 50;
            int page = request.Page > 0 ? request.Page : 1;

            DateTime? startDate = DateTime.TryParse(request.StartDate, out var parsedStart) ? parsedStart : null;
            DateTime? endDate = DateTime.TryParse(request.EndDate, out var parsedEnd) ? parsedEnd : null;

            using var ctx = new Entities();

            var query =
                from tm in ctx.TestMessage.AsNoTracking()
                join u in ctx.Users.AsNoTracking() on tm.UserId equals u.Id into userGroup
                from u in userGroup.DefaultIfEmpty()
                select new { tm, u };

            if (request.RoomId > 0)
            {
                query = query.Where(x => x.tm.RoomId == request.RoomId);
            }

            if (startDate.HasValue)
            {
                query = query.Where(x => x.tm.CreatedAt >= startDate.Value);
            }

            if (endDate.HasValue)
            {
                query = query.Where(x => x.tm.CreatedAt <= endDate.Value);
            }

            if (request.UserIds != null && request.UserIds.Any())
            {
                query = query.Where(x => request.UserIds.Contains(x.tm.UserId));
            }

            int totalCount = query.Count();

            var orderedQuery = query
                .OrderByDescending(x => x.tm.CreatedAt)
                .ThenByDescending(x => x.tm.Id);

            var pagedQuery = complete
                ? orderedQuery
                : orderedQuery.Skip((page - 1) * pageSize).Take(pageSize);

            var rows = pagedQuery
                .Select(x => new
                {
                    x.tm.Id,
                    x.tm.ToNumber,
                    x.tm.FromNumber,
                    x.tm.Message,
                    x.tm.TemplateId,
                    x.tm.UserId,
                    UserName = x.u != null ? x.u.userName : string.Empty,
                    UserEmail = x.u != null ? x.u.email : string.Empty,
                    x.tm.Status,
                    x.tm.ResponseMessage,
                    x.tm.CreatedAt,
                    x.tm.IdBackBone,
                    x.tm.RoomId,
                    x.tm.Concatenated,
                    x.tm.SpecialCharacters
                })
                .ToList();

            var items = rows.Select(x => new TestSmsReportItem
            {
                Id = x.Id,
                ToNumber = x.ToNumber,
                FromNumber = x.FromNumber,
                Message = x.Message,
                TemplateId = x.TemplateId,
                UserId = x.UserId,
                UserName = x.UserName,
                UserEmail = x.UserEmail,
                Status = ConvertDeliveryStatus(x.Status),
                ResponseMessage = x.ResponseMessage,
                CreatedAt = x.CreatedAt,
                IdBackBone = x.IdBackBone,
                RoomId = x.RoomId,
                Concatenated = x.Concatenated,
                SpecialCharacters = x.SpecialCharacters
            }).ToList();

            return new TestSmsReportResponse
            {
                TestSmsReportList = items,
                TotalCount = totalCount,
                TotalXPage = pageSize
            };
        }

        private static string ConvertDeliveryStatus(string status)
        {
            return status switch
            {
                "0" => "Enviando",
                "1" => "Entregado",
                "2" => "No entregado",
                "3" => "No enviado",
                "4" => "Fallido",
                "5" => "Excepción",
                _ => status
            };
        }
        public byte[] ExportReportToFile(ReportExportRequest request, string format, out string fileName)
        {
            var reportTitle = GetReportTitle(request.ReportType, request.PageOrigin);
            fileName = $"Reporte_{request.ReportType ?? "global"}_{DateTime.Now:yyyyMMdd_HHmmss}.{format}";

            var reportdata = new ReportRequest
            {
                CampaignIds = request.CampaignIds,
                EndDate = request.EndDate,
                UserIds = request.UserIds
            ,
                Page = 0,
                ReportType = request.ReportType,
                StartDate = request.StartDate,
                RoomId = request.RoomId ?? 0
            };

            // Obtener datos
            switch (request.ReportType?.ToLower())
            {
                case "global":
                case null:
                    var globalData = GetSmsReport(reportdata, true);
                    return GenerateFileFrom(globalData, format, reportTitle);

                case "mensajes entrantes":
                case "mensajes enviados":
                case "mensajes no enviados":
                case "mensajes rechazados":
                    var deliveryData = GetSmsReportSend(reportdata, true);
                    return GenerateFileFrom(deliveryData, format, reportTitle);

                case "clients":
                    var clientfilterrequest = new ClientFilterRequest { Page = 0 };
                    var clientData = new ClientManager().GetClientsAdmin(clientfilterrequest);
                    return GenerateFileFrom(clientData.Items, format, reportTitle);

                case "reportesadmin":
                    var data = new ReportsAdminRequest { FechaFin = DateTime.Parse(request.EndDate), FechaInicio = DateTime.Parse(request.StartDate), Page = 0, TipoReporte = int.Parse(request.PageOrigin) };
                    var ReportData = new ClientManager().GetReportsAdmin(data);
                    return GenerateFileFrom(ReportData.Items, format, reportTitle);

                case "testsms":
                case "test sms":
                case "prueba sms":
                case "test":
                    var testSmsRequest = new TestSmsReportRequest
                    {
                        RoomId = request.RoomId ?? 0,
                        StartDate = request.StartDate,
                        EndDate = request.EndDate,
                        UserIds = request.UserIds,
                        Page = 1
                    };
                    var testSmsData = GetTestSmsReport(testSmsRequest, true);
                    return GenerateFileFrom(testSmsData, format, reportTitle);

                default:
                    throw new Exception("Tipo de reporte no válido.");
            }
        }
        private static string GetReportTitle(string? reportType, string? pageOrigin)
        {
            return reportType?.ToLower() switch
            {
                "global" => "Reporte global",
                "mensajes entrantes" => "Reporte de mensajes entrantes",
                "mensajes enviados" => "Reporte de mensajes enviados",
                "mensajes no enviados" => "Reporte de mensajes no enviados",
                "mensajes rechazados" => "Reporte de mensajes rechazados",
                "testsms" or "test sms" or "prueba sms" or "test" => "Reporte de SMS de prueba",
                "clients" => "Reporte de clientes",
                "reportesadmin" => pageOrigin switch
                {
                    "1" => "Reporte administrativo",
                    "2" => "Reporte de consumo de sistema",
                    _ => "Reporte administrativo"
                },
                _ => "Reporte"
            };
        }
        public byte[] GenerateFileFrom(object data, string format, string reportTitle = "Reporte")
        {
            if (data is ReportGlobalResponse global)
                data = global.reportGlobalResponseLists;
            else if (data is ReportDeliveryResponse delivery)
                data = delivery.ReportDeliveryList;
            else if (data is TestSmsReportResponse testSms)
                data = testSms.TestSmsReportList;
            else if (data is ReportsAdminResponse admin)
                data = admin.Items;

            // Validación
            var listObj = (data as IEnumerable<object>)?.ToList();
            if (listObj == null || !listObj.Any())
                throw new Exception("No hay datos para exportar.");

            var type = listObj.First().GetType();

            // Convertir List<object> a List<T> dinámicamente
            var castedList = typeof(Enumerable)
                .GetMethod("Cast")!
                .MakeGenericMethod(type)
                .Invoke(null, new object[] { listObj });

            var toList = typeof(Enumerable)
                .GetMethod("ToList")!
                .MakeGenericMethod(type)
                .Invoke(null, new object[] { castedList });

            // Ejecutar método correcto según formato
            return format switch
            {
                "xlsx" => (byte[])typeof(ReportHelper)
                            .GetMethod("GenerateGenericExcel")!
                            .MakeGenericMethod(type)
                            .Invoke(null, new[] { toList }),
                "csv" => (byte[])typeof(ReportHelper)
                            .GetMethod("GenerateGenericCsv")!
                            .MakeGenericMethod(type)
                            .Invoke(null, new[] { toList }),
                "pdf" => (byte[])typeof(ReportHelper)
            .GetMethod("GeneratePdfWithMigraDoc")!
            .MakeGenericMethod(type)
            .Invoke(null, new object[] { toList, reportTitle }),
                _ => throw new Exception("Formato no soportado.")
            };
        }

    }
}
