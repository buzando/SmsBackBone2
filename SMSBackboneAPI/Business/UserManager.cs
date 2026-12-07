using AutoMapper;
using Contract.Response;
using Microsoft.Identity.Client;
using Modal;
using Modal.Model.Model;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using AutoMapper;
using Contract.Request;
using System.Numerics;
using System.Runtime.CompilerServices;
using Microsoft.EntityFrameworkCore;
using Modal.Model;
using log4net;
using Openpay;
using Openpay.Entities;
using Openpay.Entities.Request;
using Contract;
using Contract.Other;
using DocumentFormat.OpenXml.Spreadsheet;
using Azure.Core.Pipeline;
using DocumentFormat.OpenXml.Office2010.PowerPoint;
using DocumentFormat.OpenXml.Math;
using BCrypt;
using Microsoft.Data.SqlClient;
using System.Data;
using Azure;
using DocumentFormat.OpenXml.InkML;
using ClosedXML;
using log4net.Util;
namespace Business
{
    public class UserManager
    {
        private static readonly ILog log = LogManager.GetLogger(typeof(UserManager));

        public UserDto Login(string user, string password)
        {
            var userdto = new UserDto();
            /*Petición a base de datos*/
            using (var context = new Entities())
            {
                var passwordhash = SecurityHelper.GenerarPasswordHash(password);
                var userdb = context.Users.FirstOrDefault(p => p.email == user);

                var iguales = SecurityHelper.VerificarPassword(password, userdb.passwordHash);
                if (iguales)
                {
                    var client = context.clients.Where(x => x.id == userdb.IdCliente).FirstOrDefault();
                    if (client.Estatus != 0)
                    {
                        return null;
                    }
                    var config = new MapperConfiguration(cfg =>

cfg.CreateMap<Modal.Model.Model.Users, UserDto>()

); var mapper = new Mapper(config);

                    userdto = mapper.Map<UserDto>(userdb);
                    userdto.rol = context.Roles.Where(x => x.id == userdb.idRole).Select(x => x.Role).FirstOrDefault();
                    var assignedRoleIds = context.UserRoles
    .AsNoTracking()
    .Where(assignment => assignment.UserId == userdb.Id)
    .Select(assignment => assignment.RoleId)
    .Distinct()
    .ToList();

                    if (assignedRoleIds.Count == 0 && userdb.idRole > 0)
                    {
                        assignedRoleIds.Add(userdb.idRole);
                    }

                    userdto.permissions = context.RolePermissions
                        .AsNoTracking()
                        .Where(rolePermission =>
                            assignedRoleIds.Contains(rolePermission.RoleId) &&
                            rolePermission.Permission.IsActive)
                        .Select(rolePermission => rolePermission.Permission.PermissionCode)
                        .Where(code => code != null && code != "")
                        .Distinct()
                        .ToList();
                }
                else
                {
                    return null;
                }

            }

            return userdto;
        }

        public UserDto FindEmail(string email)
        {
            var client = string.Empty;
            try
            {

                var userdto = new UserDto();

                using (var context = new Entities())
                {
                    var userdb = context.Users.FirstOrDefault(p => p.email == email);
                    if (userdb != null)
                    {

                        var config = new MapperConfiguration(cfg =>

            cfg.CreateMap<Modal.Model.Model.Users, UserDto>()

        ); var mapper = new Mapper(config);

                        userdto = mapper.Map<UserDto>(userdb);
                        userdto.Client = context.clients.Where(x => x.id == userdb.IdCliente).Select(x => x.nombrecliente).FirstOrDefault();
                        userdto.rol = context.Roles.Where(x => x.id == userdb.idRole).Select(x => x.Role).FirstOrDefault();
                    }
                    else
                    {
                        return null;
                    }

                }

                //UserDto result = new UserDto
                //{
                //    userName = user,
                //    email = "user@correo.com",
                //    accessFailedCount = 0,
                //    lockoutEnabled = false,
                //    rol = 0,
                //    status = true
                //};

                return userdto;
            }
            catch (Exception e)
            {
                log.Error(e.Message);
                return null;
            }
        }

        public List<UserAdministrationDTO> FindUsers(int Client)
        {
            var userDtoList = new List<UserAdministrationDTO>();
            try
            {

                using (var ctx = new Entities())
                {
                    userDtoList = ctx.roomsbyuser
    .Join(ctx.Users,
          rb => rb.idUser, // Clave foránea en roomsbyuser
          u => u.Id,       // Clave primaria en users
          (rb, u) => new { rb, u }) // Combina roomsbyuser y users
    .Join(ctx.clients,
          combined => combined.u.IdCliente, // Clave foránea en users
          c => c.id,                        // Clave primaria en clients
          (combined, c) => new { combined.rb, combined.u, c }) // Combina users con clients
    .Join(ctx.Roles,
          combined => combined.u.idRole,   // Clave foránea en users
          r => r.id,                       // Clave primaria en Roles
          (combined, r) => new { combined.rb, combined.u, combined.c, r }) // Combina con Roles
    .Where(x => x.c.id == Client) // Filtra por id del cliente aquí
    .GroupBy(x => new
    {
        x.u.Id,
        x.u.firstName,
        x.u.email,
        x.u.status,
        x.u.idRole,
        x.r.Role,
        x.u.phonenumber,
        x.c.nombrecliente
    })
    .Select(group => new UserAdministrationDTO
    {
        id = group.Key.Id,
        name = group.Key.firstName,
        email = group.Key.email,
        idRole = group.Key.idRole,
        Role = group.Key.Role,
        Rooms = string.Join(", ", group.Select(g => g.rb.Rooms.name)),
        PhoneNumber = group.Key.phonenumber,
        Client = group.Key.nombrecliente
    })
    .ToList();
                }

                userDtoList = userDtoList.Where(x => x.Role != "Root" && x.Role != "Telco").ToList();

                // UserRole es la fuente de verdad para las asignaciones múltiples.
                // Conserva idRole como respaldo para usuarios anteriores a la migración.
                using (var assignmentContext = new Entities())
                {
                    var userIds = userDtoList.Select(user => user.id).Distinct().ToList();
                    var assignments = assignmentContext.UserRoles
                        .AsNoTracking()
                        .Where(link => userIds.Contains(link.UserId))
                        .Select(link => new { link.UserId, link.RoleId })
                        .ToList()
                        .GroupBy(link => link.UserId)
                        .ToDictionary(
                            group => group.Key,
                            group => group.Select(link => link.RoleId).Distinct().ToList());

                    foreach (var user in userDtoList)
                    {
                        user.RoleIds = assignments.TryGetValue(user.id, out var assignedRoleIds)
                            ? assignedRoleIds
                            : new List<int> { user.idRole };
                    }
                }

                return userDtoList;
            }
            catch (Exception e)
            {
                return userDtoList;
            }
        }

        public bool LockUser(lockDTO user)
        {
            var userdto = new UserDto();
            user.lockoutEndDateUtc = DateTime.Now.AddMinutes(30);
            /*Petición a base de datos*/
            using (var context = new Entities())
            {
                var userdb = context.Users.FirstOrDefault(p => p.Id == user.Id);

                userdb.lockoutEnabled = user.lockoutEnabled;
                userdb.lockoutEndDateUtc = user.lockoutEndDateUtc;
                context.SaveChanges();

            }

            return true;
        }
        public bool FindEmailToken(string email, string token)
        {
            using (var ctx = new Entities())
            {
                var user = ctx.Users.Where(x => x.email == email).FirstOrDefault();
                if (user == null)
                {
                    return false;
                }
                else
                {
                    var tokenexists = ctx.UserAccountRecovery.Where(x => x.iduser == user.Id && x.token.ToLower() == token.ToLower() && x.Expiration >= DateTime.Now).FirstOrDefault();
                    if (tokenexists == null)
                    {
                        return false;
                    }
                    else
                    {
                        user.emailConfirmed = true;
                        ctx.SaveChanges();
                    }

                }
                return true;
            }
        }
        public string GeneraToken(int iduser, int tipo)
        {
            var token = string.Empty;
            try
            {

                Guid miGuid = Guid.NewGuid();

                token = miGuid.ToString().Replace("-", string.Empty);

                using (var ctx = new Entities())
                {
                    var recovery = new UserAccountRecovery { Expiration = DateTime.Now.AddDays(1), iduser = iduser, token = token, type = tipo.ToString() };
                    ctx.UserAccountRecovery.Add(recovery);
                    ctx.SaveChanges();
                }

            }
            catch (Exception)
            {
                token = string.Empty;
            }
            return token;
        }

        public async Task<string> EnvioCodigo(string dato, string tipo, string type)
        {

            var token = string.Empty;
            try
            {

                if (tipo == "EMAIL")
                {
                    Random random = new Random();
                    int randomNumber = random.Next(100000, 1000000);

                    token = randomNumber.ToString();

                    var body = MailManager.GenerateMailMessage(dato, token, "", type);
                    bool emailResponse = MailManager.SendEmail(dato, "Confirm your email", body);

                }
                if (tipo == "SMS")
                {

                    if (ApiBackBoneManager.UseBackbone())
                    {

                        Random random = new Random();
                        int randomNumber = random.Next(100000, 1000000);

                        token = randomNumber.ToString();
                        var usuario = Common.ConfigurationManagerJson("USRAUTENTIFICATION");
                        var PSS = Common.ConfigurationManagerJson("PSSAUTENTIFICATION");
                        var tokensesion = await new ApiBackBoneManager().LoginResponse(usuario, PSS);

                        var envio = await new ApiBackBoneManager().SendCode(dato, token, tokensesion);
                    }
                    else
                    {
                        token = "123456";
                    }
                }
            }
            catch (Exception e)
            {
                token = string.Empty;
            }
            return token;
        }

        public bool SaveTwoFactor(string email)
        {
            var userdto = new UserDto();
            /*Petición a base de datos*/
            using (var context = new Entities())
            {
                var userdb = context.Users.FirstOrDefault(p => p.email == email);
                if (userdb != null)
                {

                    userdb.TwoFactorAuthentication = true;
                    context.SaveChanges();
                }
                else
                {
                    return false;
                }

            }

            //UserDto result = new UserDto
            //{
            //    userName = user,
            //    email = "user@correo.com",
            //    accessFailedCount = 0,
            //    lockoutEnabled = false,
            //    rol = 0,
            //    status = true
            //};
            return true;
        }

        public List<RoomsDTO> roomsByUser(string email)
        {
            var rooms = new List<RoomsDTO>();
            try
            {

                using (var ctx = new Entities())
                {
                    rooms = ctx.roomsbyuser
    .Join(ctx.Users,
          rb => rb.idUser, // Clave foránea en roomsbyuser
          u => u.Id,       // Clave primaria en users
          (rb, u) => new { rb, u }) // Combina roomsbyuser y users
    .Where(combined => combined.u.email == email) // Filtra por el email aquí
    .Join(ctx.clients,
          combined => combined.u.IdCliente, // Clave foránea en users
          c => c.id,                        // Clave primaria en clients
          (combined, c) => new RoomsDTO
          {
              id = combined.rb.Rooms.id,                   // ID de roomsbyuser
              iduser = combined.u.Id,               // ID del usuario
              name = combined.rb.Rooms.name,        // Nombre de la sala
              description = combined.rb.Rooms.description, // Descripción de la sala
              credits = combined.rb.Rooms.credits,  // Créditos de la sala
              long_sms = combined.rb.Rooms.long_sms,// SMS largos
              calls = combined.rb.Rooms.calls,      // Llamadas
              idClient = combined.u.IdCliente,      // ID del cliente
              Cliente = c.nombrecliente,             // Nombre del cliente
              short_sms = combined.rb.Rooms.short_sms
          })
    .ToList();
                    rooms = rooms
    .GroupBy(x => x.name) // Agrupa por nombre
    .Select(g => g.First()) // Toma el primer elemento de cada grupo
    .ToList();
                }

                return rooms;
            }
            catch (Exception e)
            {
                return rooms;
            }
        }
        public List<RoomsDTO> roomsByUser(int clientId)
        {
            var rooms = new List<RoomsDTO>();
            try
            {
                using (var ctx = new Entities())
                {
                    rooms = (
                        from r in ctx.Rooms
                        join rbu in ctx.roomsbyuser on r.id equals rbu.idRoom
                        join u in ctx.Users on rbu.idUser equals u.Id
                        join c in ctx.clients on u.IdCliente equals c.id
                        where u.IdCliente == clientId
                        select new RoomsDTO
                        {
                            id = r.id,
                            iduser = u.Id,
                            name = r.name,
                            description = r.description,
                            credits = r.credits,
                            long_sms = r.long_sms,
                            short_sms = r.short_sms,
                            calls = r.calls,
                            idClient = u.IdCliente,
                            Cliente = c.nombrecliente
                        }
                    )
                    .GroupBy(x => new { x.id, x.name })
                    .Select(g => g.First())
                    .ToList();
                }
                return rooms;
            }
            catch { return rooms; }
        }


        public bool NewPassword(PasswordResetDTO pass)
        {
            try
            {
                using (var ctx = new Entities())
                {
                    var user = ctx.Users.Where(x => x.email == pass.Email).FirstOrDefault();
                    if (user != null)
                    {
                        var cliente = ctx.clients.Where(x => x.id == user.IdCliente).FirstOrDefault();
                        if (cliente != null)
                        {
                            cliente.TmpPassword = false;
                        }
                        var pww = SecurityHelper.GenerarPasswordHash(pass.NewPassword);
                        user.passwordHash = pww;
                        user.TwoFactorAuthentication = pass.TwoFactorAuthentication;
                        ctx.SaveChanges();
                        return true;
                    }
                    else
                    {
                        return false;
                    }
                }

            }
            catch (Exception e)
            {
                return false;
            }
        }

        public CreditDto GetCredit(string userName)
        {
            //Realizar petición a base de datos.
            return new CreditDto
            {
                Credit = 0
            };
        }


        public UserDto AddUserFromRegister(RegisterUser register)
        {
            try
            {
                var password = SecurityHelper.GenerarPasswordHash(register.Password);

                var user = new Modal.Model.Model.Users
                {
                    accessFailedCount = 0,
                    Call = register.llamada,
                    clauseAccepted = false,
                    createDate = DateTime.Now,
                    email = register.email,
                    emailConfirmed = false,
                    firstName = register.firstName,
                    lastName = register.lastName,
                    lastPasswordChangeDate = DateTime.Now,
                    lockoutEnabled = false,
                    passwordHash = password,
                    phonenumber = register.phone,
                    SMS = register.sms,
                    userName = register.email,
                    lockoutEndDateUtc = null,
                    TwoFactorAuthentication = false,
                    status = true,
                    SecondaryEmail = register.emailConfirmation,
                    futurerooms = false
                };
                var cliente = new ClientManager().ObtenerClienteporNombre(register.client);
                if (cliente != null)
                {

                    user.IdCliente = cliente.id;
                    using (var ctx = new Entities())
                    using (var transaction = ctx.Database.BeginTransaction())
                    {
                        var idrole = ctx.Roles
                            .Where(x => x.Role != null && x.Role.ToLower() == "administrador")
                            .Select(x => x.id)
                            .FirstOrDefault();
                        if (idrole <= 0)
                            throw new InvalidOperationException("No se encontró el rol Administrador.");

                        user.idRole = idrole;
                        ctx.Users.Add(user);
                        ctx.SaveChanges();
                        ctx.UserRoles.Add(new UserRole
                        {
                            UserId = user.Id,
                            RoleId = idrole,
                            CreatedAt = DateTime.UtcNow
                        });
                        ctx.SaveChanges();
                        transaction.Commit();
                    }
                    var config = new MapperConfiguration(cfg =>

    cfg.CreateMap<Modal.Model.Model.Users, UserDto>()

); var mapper = new Mapper(config);

                    var userdto = mapper.Map<UserDto>(user);
                    return userdto;
                }
                else
                {
                    return null;
                }
            }
            catch (Exception e)
            {
                log.Error(e.Message);
                return null;
            }
        }

        private static List<Roles> ResolveAssignableRoles(
            Entities ctx,
            UserAddDTO register,
            int idCliente)
        {
            var roleIds = (register.RoleIds ?? new List<int>())
                .Where(roleId => roleId > 0)
                .Distinct()
                .ToList();

            // Compatibilidad para formularios antiguos que todavía mandan Profile.
            if (roleIds.Count == 0 && !string.IsNullOrWhiteSpace(register.Profile))
            {
                var legacyRole = ctx.Roles.FirstOrDefault(role =>
                    role.Role != null &&
                    role.Role.ToLower() == register.Profile.Trim().ToLower() &&
                    (role.idCliente == null || role.idCliente == idCliente));

                if (legacyRole != null)
                    roleIds.Add(legacyRole.id);
            }

            if (roleIds.Count == 0)
                throw new ArgumentException("Selecciona al menos un rol válido.");

            var roles = ctx.Roles
                .Where(role =>
                    roleIds.Contains(role.id) &&
                    (role.idCliente == null || role.idCliente == idCliente) &&
                    role.Role != null &&
                    role.Role.ToLower() != "mesa" &&
                    role.Role.ToLower() != "root" &&
                    role.Role.ToLower() != "telco")
                .ToList();

            if (roles.Count != roleIds.Count)
                throw new ArgumentException("Uno o más roles no existen o no están disponibles para este cliente.");

            var defaultRoles = roles.Where(role => role.idCliente == null).ToList();
            var customRoles = roles.Where(role => role.idCliente != null).ToList();
            if (defaultRoles.Count > 1 || (defaultRoles.Count == 1 && customRoles.Count > 0))
                throw new ArgumentException("Selecciona un solo rol predeterminado o uno o más roles personalizados.");

            // Conserva el orden solicitado para que el idRole legado sea determinista.
            return roleIds.Select(roleId => roles.First(role => role.id == roleId)).ToList();
        }

        public int AddUserFromManage(UserAddDTO register)
        {
            try
            {
                var user = new Modal.Model.Model.Users
                {
                    accessFailedCount = 0,
                    Call = false,
                    clauseAccepted = false,
                    createDate = DateTime.Now,
                    email = register.Email,
                    emailConfirmed = false,
                    firstName = register.FirstName,
                    lastName = "",
                    lastPasswordChangeDate = DateTime.Now,
                    lockoutEnabled = false,
                    passwordHash = SecurityHelper.GenerarPasswordHash(register.Password),
                    phonenumber = register.PhoneNumber,
                    SMS = false,
                    userName = register.Email,
                    lockoutEndDateUtc = null,
                    TwoFactorAuthentication = false,
                    status = true,
                    IdCliente = register.IdCliente,
                    futurerooms = register.FutureRooms,
                    SecondaryEmail = register.ConfirmationEmail
                };



                using (var ctx = new Entities())
                using (var transaction = ctx.Database.BeginTransaction())
                {
                    var selectedRoles = ResolveAssignableRoles(ctx, register, register.IdCliente);
                    var defaultRole = selectedRoles.FirstOrDefault(role => role.idCliente == null);
                    user.idRole = defaultRole?.id ?? selectedRoles[0].id;
                    ctx.Users.Add(user);
                    ctx.SaveChanges();
                    foreach (var role in selectedRoles)
                    {
                        ctx.UserRoles.Add(new UserRole
                        {
                            UserId = user.Id,
                            RoleId = role.id,
                            CreatedAt = DateTime.UtcNow
                        });
                    }
                    ctx.SaveChanges();
                    transaction.Commit();
                }

                return user.Id;

            }
            catch (Exception e)
            {
                return 0;
            }
        }

        public bool UpdateUser(UserAddDTO register)
        {
            try
            {
                using (var ctx = new Entities())
                using (var transaction = ctx.Database.BeginTransaction())
                {
                    var usuarer = ctx.Users.Where(u => u.Id == register.IdUsuario).FirstOrDefault();
                    if (usuarer == null)
                        return false;

                    var selectedRoles = ResolveAssignableRoles(ctx, register, usuarer.IdCliente);
                    var defaultRole = selectedRoles.FirstOrDefault(role => role.idCliente == null);

                    usuarer.firstName = register.FirstName;
                    usuarer.phonenumber = register.PhoneNumber;
                    usuarer.idRole = defaultRole?.id ?? selectedRoles[0].id;

                    var existingAssignments = ctx.UserRoles
                        .Where(link => link.UserId == usuarer.Id)
                        .ToList();
                    var selectedRoleIdSet = new HashSet<int>(selectedRoles.Select(role => role.id));
                    ctx.UserRoles.RemoveRange(existingAssignments.Where(link =>
                        !selectedRoleIdSet.Contains(link.RoleId)));
                    var existingRoleIdSet = new HashSet<int>(existingAssignments.Select(link => link.RoleId));
                    foreach (var role in selectedRoles.Where(role => !existingRoleIdSet.Contains(role.id)))
                    {
                        ctx.UserRoles.Add(new UserRole
                        {
                            UserId = usuarer.Id,
                            RoleId = role.id,
                            CreatedAt = DateTime.UtcNow
                        });
                    }


                    ctx.SaveChanges();
                    transaction.Commit();
                }

                return true;

            }
            catch (Exception e)
            {
                return false;
            }
        }
        public bool UpdateUserRegistration(UserFinishRegistrationDTO register)
        {
            try
            {
                using (var ctx = new Entities())
                {
                    var usuarer = ctx.Users.Where(u => u.email == register.Email).FirstOrDefault();
                    usuarer.firstName = register.FirstName;
                    usuarer.phonenumber = register.Phonenumber;
                    usuarer.lastName = register.LastName;
                    usuarer.emailConfirmed = true;

                    ctx.SaveChanges();
                }

                return true;

            }
            catch (Exception e)
            {
                return false;
            }
        }
        public bool UpdateLogUser(UpdateUser update)
        {
            try
            {
                using (var ctx = new Entities())
                {
                    var usuarer = ctx.Users.Where(u => u.email == update.Email).FirstOrDefault();
                    usuarer.firstName = update.FirstName;
                    usuarer.phonenumber = update.PhoneNumber;
                    if (!string.IsNullOrEmpty(update.Password))
                    {

                        usuarer.passwordHash = update.Password;
                    }
                    usuarer.lastName = update.LastName;
                    usuarer.lastPasswordChangeDate = DateTime.Now;

                    ctx.SaveChanges();
                }

                return true;

            }
            catch (Exception e)
            {
                return false;
            }
        }

        public bool DeleteUser(int id)
        {
            try
            {
                using (var ctx = new Entities())
                {
                    var roleAssignments = ctx.UserRoles.Where(x => x.UserId == id).ToList();
                    ctx.UserRoles.RemoveRange(roleAssignments);

                    var roomforeign = ctx.roomsbyuser.Where(x => x.idUser == id).ToList();
                    ctx.roomsbyuser.RemoveRange(roomforeign);
                    ctx.SaveChanges();

                    var tokens = ctx.UserAccountRecovery.Where(x => x.iduser == id).ToList();
                    ctx.UserAccountRecovery.RemoveRange(tokens);
                    ctx.SaveChanges();

                    var users = ctx.Users.Where(x => x.Id == id).FirstOrDefault();
                    ctx.Users.Remove(users);
                    ctx.SaveChanges();

                }
                return true;
            }
            catch (Exception e)
            {
                return false;
            }
        }

        #region billing

        public bool AddBillingInformation(BillingInformationDto billing)
        {
            try
            {
                using (var ctx = new Entities())
                {
                    var iduser = ctx.Users.Where(x => x.email == billing.Email).FirstOrDefault();
                    var exist = ctx.BillingInformation.Where(x => x.User.email == billing.Email).FirstOrDefault();
                    if (exist == null)
                    {

                        var newbilling = new BillingInformation
                        {
                            userId = iduser.Id,
                            BusinessName = billing.BusinessName,
                            Cfdi = billing.Cfdi,
                            PostalCode = billing.PostalCode,
                            TaxId = billing.TaxId,
                            TaxRegime = billing.TaxRegime,
                            PersonType = billing.PersonType,
                            Street = billing.Street,
                            ExtNumber = billing.ExtNumber,
                            IntNumber = billing.IntNumber,
                            Colony = billing.Colony,
                            City = billing.City,
                            State = billing.State,
                            CreatedAt = DateTime.Now
                        };
                        ctx.BillingInformation.Add(newbilling);
                    }
                    else
                    {
                        exist.TaxRegime = billing.TaxRegime;
                        exist.TaxId = billing.TaxId;
                        exist.BusinessName = billing.BusinessName;
                        exist.Cfdi = billing.Cfdi;
                        exist.PostalCode = billing.PostalCode;
                        exist.PersonType = billing.PersonType;
                        exist.Street = billing.Street;
                        exist.ExtNumber = billing.ExtNumber;
                        exist.IntNumber = billing.IntNumber;
                        exist.Colony = billing.Colony;
                        exist.City = billing.City;
                        exist.State = billing.State;
                        exist.UpdatedAt = DateTime.Now;
                    }

                    ctx.SaveChanges();
                    return true;
                }
            }
            catch (Exception e)
            {
                return false;
            }
        }

        public bool UpdateBillingInformation(BillingInformationDto billing)
        {
            try
            {
                using (var ctx = new Entities())
                {
                    var BillingInformation = ctx.BillingInformation.Where(u => u.User.email == billing.Email).FirstOrDefault();
                    BillingInformation.TaxRegime = billing.TaxRegime;
                    BillingInformation.TaxId = billing.TaxId;
                    BillingInformation.BusinessName = billing.BusinessName;
                    BillingInformation.Cfdi = billing.Cfdi;
                    BillingInformation.PostalCode = billing.PostalCode;
                    BillingInformation.PersonType = billing.PersonType;
                    BillingInformation.Street = billing.Street;
                    BillingInformation.ExtNumber = billing.ExtNumber;
                    BillingInformation.IntNumber = billing.IntNumber;
                    BillingInformation.Colony = billing.Colony;
                    BillingInformation.City = billing.City;
                    BillingInformation.State = billing.State;
                    BillingInformation.UpdatedAt = DateTime.Now;

                    ctx.SaveChanges();
                }

                return true;

            }
            catch (Exception e)
            {
                return false;
            }
        }

        public BillingInformationDto GetBillingInformation(string Email)
        {
            var billing = new BillingInformationDto();
            try
            {
                using (var ctx = new Entities())
                {
                    billing = ctx.BillingInformation.Select(x => new BillingInformationDto
                    {
                        Email = x.User.email,
                        BusinessName = x.BusinessName,
                        Cfdi = x.Cfdi,
                        PostalCode = x.PostalCode,
                        TaxId = x.TaxId,
                        TaxRegime = x.TaxRegime,
                        PersonType = x.PersonType,
                        Street = x.Street,
                        ExtNumber = x.ExtNumber,
                        IntNumber = x.IntNumber,
                        Colony = x.Colony,
                        City = x.City,
                        State = x.State
                    }).Where(x => x.Email == Email).FirstOrDefault();
                }
                return billing;
            }
            catch (Exception e)
            {
                return null;
            }
        }
        #endregion

        #region recharge
        public string RechargeUser(CreditRechargeRequest credit)
        {
            log.Info("Comenzando proceso");
            var tarjeta = new creditcards();
            var room = new rooms();
            var usuario = new Modal.Model.Model.Users();
            try
            {
                using (var ctx = new Entities())
                {
                    tarjeta = ctx.creditcards.Where(x => x.Id == credit.IdCreditCard).FirstOrDefault();
                    usuario = ctx.Users.Where(x => x.Id == credit.IdUser).FirstOrDefault();
                    room = (from r in ctx.Rooms
                            join rbu in ctx.roomsbyuser on r.id equals rbu.idRoom
                            where r.name == credit.room && rbu.idUser == credit.IdUser
                            select r).FirstOrDefault();
                }

                if (string.IsNullOrEmpty(tarjeta.token_id) || string.IsNullOrEmpty(tarjeta.token_id_customer))
                    return "Error: Token de tarjeta o cliente no disponible";

                var creditrecharge = new CreditRecharge
                {
                    Chanel = credit.Chanel,
                    idCreditCard = credit.IdCreditCard,
                    quantityCredits = credit.QuantityCredits,
                    quantityMoney = credit.QuantityMoney,
                    RechargeDate = DateTime.Now,
                    idUser = credit.IdUser,
                    AutomaticInvoice = credit.AutomaticInvoice,
                    idRoom = room.id
                };
                //aqui va el openpay

                // === Openpay ===

                var apiKey = Common.ConfigurationManagerJson("APIKEY"); // Tu API Key sandbox
                var merchantId = Common.ConfigurationManagerJson("MERCHANTID"); // Tu merchant ID
                var openpay = new OpenpayAPI(apiKey, merchantId);

                var boolproduction = Common.ConfigurationManagerJson("OPENPAYPRODUCTION");
                var prodution = bool.Parse(boolproduction);
                openpay.Production = prodution;

                var chargeRequest = new ChargeRequest
                {
                    Method = "card",
                    SourceId = tarjeta.token_id,
                    Amount = credit.QuantityMoney,
                    Description = "Recarga de créditos",
                    Currency = "MXN",
                    DeviceSessionId = "kR1v4EXgk0kpbv2e4HkQWg9oBytTR84f",
                    Use3DSecure = true,
                    RedirectUrl = Common.ConfigurationManagerJson("OPENPAY_REDIRECT_URL"),
                };

                var charge = new Charge();

                try
                {

                    charge = openpay.ChargeService.Create(tarjeta.token_id_customer, chargeRequest);

                }
                catch (Openpay.OpenpayException e)
                {
                    using (var ctx = new Entities())
                    {
                        log.ErrorExt("Error en recarga" + e.RequestId);
                        creditrecharge.Estatus = "Error";
                        creditrecharge.EstatusError = e.Message + e.RequestId;
                        ctx.CreditRecharge.Add(creditrecharge);

                        ctx.SaveChanges();

                    }
                    return "Error";
                }
                creditrecharge.Estatus = charge.Status;
                switch (charge.Status.ToLower())
                {
                    case "completed":
                        creditrecharge.Estatus = "Exitoso";
                        break;
                    case "in_progress":
                        creditrecharge.Estatus = "En progreso";
                        break;
                    case "failed":
                        creditrecharge.Estatus = "Fallida";
                        break;
                    case "cancelled":
                        creditrecharge.Estatus = "Cancelada";
                        break;
                    case "charge_pending":
                        creditrecharge.Estatus = "Cargo Pendiente";
                        break;
                    default:
                        break;
                }
                //creditrecharge.transactionId = charge.Id;

                using (var ctx = new Entities())
                {
                    ctx.CreditRecharge.Add(creditrecharge);

                    ctx.SaveChanges();

                    var openpayRecord = new CreditRechargeOpenPay
                    {
                        IdCreditRecharge = creditrecharge.Id,
                        ChargeId = charge.Id,
                        idopenpay = charge.Id,
                        BankAuthorization = charge.Authorization,
                        Amount = charge.Amount,
                        Status = charge.Status,
                        CreationDate = charge.CreationDate.HasValue ? charge.CreationDate.Value : DateTime.Now,
                        CardId = charge.Card?.Id,
                        CustomerId = charge.Customer?.Id,
                        Conciliated = charge.Conciliated,
                        Description = charge.Description
                    };

                    ctx.CreditRechargeOpenPay.Add(openpayRecord);
                    ctx.SaveChanges();
                }
                return charge.PaymentMethod.Url;
            }
            catch (Exception e)
            {
                log.Error(e.ToString());
                return e.ToString();

            }
        }
        public string RechargeUser2(CreditRechargeRequest credit)
        {
            log.Info("Comenzando proceso (modo simulado)");
            var room = new rooms();
            var usuario = new Modal.Model.Model.Users();

            try
            {
                using (var ctx = new Entities())
                {
                    usuario = ctx.Users.Where(x => x.Id == credit.IdUser).FirstOrDefault();
                    room = (from r in ctx.Rooms
                            join rbu in ctx.roomsbyuser on r.id equals rbu.idRoom
                            where r.name == credit.room && rbu.idUser == credit.IdUser
                            select r).FirstOrDefault();
                }

                // Crear registro de recarga
                var creditrecharge = new CreditRecharge
                {
                    Chanel = credit.Chanel,
                    idCreditCard = credit.IdCreditCard,
                    quantityCredits = credit.QuantityCredits,
                    quantityMoney = credit.QuantityMoney,
                    RechargeDate = DateTime.Now,
                    idUser = credit.IdUser,
                    AutomaticInvoice = credit.AutomaticInvoice,
                    idRoom = room.id,
                    Estatus = "Exitoso" // Simulación: siempre exitoso
                };

                using (var ctx = new Entities())
                {
                    ctx.CreditRecharge.Add(creditrecharge);
                    ctx.SaveChanges();

                    // Simular registro en tabla OpenPay
                    var openpayRecord = new CreditRechargeOpenPay
                    {
                        IdCreditRecharge = creditrecharge.Id,
                        ChargeId = Guid.NewGuid().ToString(),
                        idopenpay = Guid.NewGuid().ToString(),
                        BankAuthorization = "SIMULATED-AUTH",
                        Amount = credit.QuantityMoney,
                        Status = "completed",
                        CreationDate = DateTime.Now,
                        CardId = "SIMULATED-CARD",
                        CustomerId = "SIMULATED-CUSTOMER",
                        Conciliated = true,
                        Description = "Recarga simulada de créditos"
                    };

                    ctx.CreditRechargeOpenPay.Add(openpayRecord);
                    ctx.SaveChanges();
                }

                // Simular URL de retorno (en OpenPay sería la URL de redirección 3DS)
                return "/recarga/simulado/exitoso";
            }
            catch (Exception e)
            {
                log.Error(e.ToString());
                return "Error: " + e.Message;
            }
        }
        public bool VerifyRechargeStatus(string idRecharge)
        {
            try
            {
                using (var ctx = new Entities())
                {
                    // Busca el registro en tu base local
                    var openpayRecord = ctx.CreditRechargeOpenPay.FirstOrDefault(x => x.idopenpay.ToString() == idRecharge);
                    if (openpayRecord == null)
                    {
                        log.Warn($"No se encontró recarga con ID {idRecharge}");
                        return false;
                    }

                    var creditRecharge = ctx.CreditRecharge.FirstOrDefault(x => x.Id == openpayRecord.IdCreditRecharge);
                    if (creditRecharge == null)
                    {
                        log.Warn($"No se encontró el registro base de CreditRecharge para ID {idRecharge}");
                        return false;
                    }

                    // Configuración Openpay
                    var apiKey = Common.ConfigurationManagerJson("APIKEY");
                    var merchantId = Common.ConfigurationManagerJson("MERCHANTID");
                    var boolProduction = Common.ConfigurationManagerJson("OPENPAYPRODUCTION");
                    var production = bool.Parse(boolProduction);

                    var openpay = new OpenpayAPI(apiKey, merchantId)
                    {
                        Production = production
                    };

                    // Consulta el charge en Openpay
                    var charge = openpay.ChargeService.Get(openpayRecord.CustomerId, openpayRecord.ChargeId);

                    if (charge != null)
                    {
                        // Mapear estatus OpenPay a estatus local
                        switch (charge.Status.ToLower())
                        {
                            case "completed":
                                creditRecharge.Estatus = "Exitoso";
                                break;
                            case "in_progress":
                                creditRecharge.Estatus = "En progreso";
                                break;
                            case "failed":
                                creditRecharge.Estatus = "Fallida";
                                creditRecharge.EstatusError = charge.ErrorMessage;
                                break;
                            case "cancelled":
                                creditRecharge.Estatus = "Cancelada";
                                break;
                            case "charge_pending":
                                creditRecharge.Estatus = "Cargo Pendiente";
                                break;
                            default:
                                creditRecharge.Estatus = "Recarga fallida";
                                creditRecharge.EstatusError = charge.ErrorMessage;
                                break;
                        }

                        // Actualizar datos del cargo en tabla OpenPay
                        openpayRecord.Status = charge.Status;
                        openpayRecord.Conciliated = charge.Conciliated;
                        openpayRecord.Description = charge.Description;
                        openpayRecord.Amount = charge.Amount;
                        openpayRecord.CreationDate = charge.CreationDate ?? DateTime.Now;

                        // Si fue exitoso y aún no se han sumado los créditos
                        if (creditRecharge.Estatus == "Exitoso")
                        {
                            var room = ctx.Rooms.Where(x => x.id == creditRecharge.idRoom).FirstOrDefault();

                            if (room != null)
                            {
                                if (creditRecharge.Chanel.ToLower() == "short_sms")
                                {
                                    room.short_sms += creditRecharge.quantityCredits;
                                    room.credits += creditRecharge.quantityCredits;
                                }
                                else
                                {
                                    room.long_sms += creditRecharge.quantityCredits;
                                    room.credits += creditRecharge.quantityCredits;
                                }
                            }

                            var acceso = (from rbu in ctx.roomsbyuser
                                          join u in ctx.Users on rbu.idUser equals u.Id
                                          join c in ctx.clients on u.IdCliente equals c.id
                                          join ca in ctx.Client_Access on c.id equals ca.client_id
                                          where rbu.idRoom == creditRecharge.idRoom
                                          select ca).FirstOrDefault();

                            if (ApiBackBoneManager.UseBackbone())
                            {

                                var admintoken = new ApiBackBoneManager().LoginResponse(Common.ConfigurationManagerJson("USRBACKBONE"), Common.ConfigurationManagerJson("PSSBACKBONE"));
                                var recarga = new ApiBackBoneManager().AddCredit(admintoken.Result.token, acceso.id_backbone, (int)(creditRecharge.quantityCredits));
                            }

                        }

                        ctx.SaveChanges();
                        log.Info($"Actualizado el estatus de recarga {idRecharge} a '{creditRecharge.Estatus}' correctamente.");
                        return true;
                    }
                    else
                    {
                        log.Warn($"No se encontró el charge en Openpay para ChargeId {openpayRecord.ChargeId}");
                        return false;
                    }
                }
            }
            catch (Exception ex)
            {
                log.Error($"Error al verificar el estatus de recarga {idRecharge}: {ex.Message}");
                return false;
            }
        }

        public int VerifyAllPendingRecharges()
        {
            int procesados = 0;

            using (var ctx = new Entities()) // tu DbContext real
            {
                var pendientes = ctx.CreditRechargeOpenPay
                    .Where(x => x.Description == "En progreso" || x.Description == "Cargo pendiente")
                    .Select(x => x.idopenpay)
                    .ToList();

                foreach (var id in pendientes)
                {
                    try
                    {
                        // Reusa tu método actual que ya actualiza estatus y créditos
                        var result = VerifyRechargeStatus(id);
                        if (result) procesados++;
                    }
                    catch (Exception ex)
                    {
                        // Loguea error pero sigue con los demás
                        Console.WriteLine($"Error verificando {id}: {ex.Message}");
                    }
                }
            }

            return procesados;
        }


        public List<CreditHystoric> GetHistoricByUser(Datepickers credit)
        {
            var historic = new List<CreditHystoric>();
            try
            {

                using (var ctx = new Entities())
                {
                    historic = (from cr in ctx.CreditRecharge
                                join u in ctx.Users on cr.idUser equals u.Id
                                join c in ctx.clients on u.IdCliente equals c.id
                                join cc in ctx.creditcards on cr.idCreditCard equals cc.Id
                                where cr.RechargeDate >= credit.FechaInicio && cr.RechargeDate <= credit.FechaFin && credit.IdUser == credit.IdUser
                                select new CreditHystoric
                                {
                                    id = cr.Id,
                                    Client = c.nombrecliente,
                                    quantityMoney = cr.quantityMoney,
                                    RechargeDate = cr.RechargeDate,
                                    Estatus = cr.Estatus,
                                    PaymentMethod = $"{cc.Type} •••• {cc.card_number.Substring(cc.card_number.Length - 4)} - {cc.card_name}",

                                    FacturadaPreviamente = ctx.FacturaResumen.Any(fr => fr.RechargeId == cr.Id)
                                }).ToList();

                }
                return historic;
            }
            catch (Exception e)
            {
                return new List<CreditHystoric>();
            }
        }

        public bool SaveRechargeSettings(AmountNotificationRequest Amount)
        {
            var recharge = new AmountNotification();
            try
            {
                using (var ctx = new Entities())
                {
                    var existe = ctx.AmountNotification.Where(x => x.IdRoom == Amount.IdRoom).FirstOrDefault();
                    if (existe == null)
                    {
                        recharge.AmountValue = Amount.AmountValue ?? 0;
                        recharge.short_sms = Amount.ShortSms;
                        recharge.long_sms = Amount.LongSms;
                        recharge.call = Amount.Call;
                        recharge.AutoRecharge = Amount.AutoRecharge;
                        recharge.AutoRechargeAmountNotification = Amount.AutoRechargeAmountNotification;
                        recharge.AutoRechargeAmount = Amount.AutoRechargeAmount;
                        recharge.IdRoom = Amount.IdRoom;
                        recharge.IdCreditCard = Amount.IdCreditCard;
                        ctx.AmountNotification.Add(recharge);
                        ctx.SaveChanges();
                        foreach (var item in Amount.Users)
                        {
                            var byuser = new AmountNotificationUser();
                            byuser.NotificationId = recharge.id;
                            byuser.UserId = ctx.Users.Where(x => x.email == item).Select(x => x.Id).FirstOrDefault();
                            ctx.AmountNotificationUser.Add(byuser);
                        }

                    }
                    else
                    {
                        existe.AmountValue = Amount.AmountValue ?? 0;
                        existe.short_sms = Amount.ShortSms;
                        existe.long_sms = Amount.LongSms;
                        existe.call = Amount.Call;
                        existe.AutoRecharge = Amount.AutoRecharge;
                        existe.AutoRechargeAmountNotification = Amount.AutoRechargeAmountNotification;
                        existe.AutoRechargeAmount = Amount.AutoRechargeAmount;
                        existe.IdRoom = Amount.IdRoom;
                        existe.IdCreditCard = Amount.IdCreditCard;
                        ctx.SaveChanges();
                        foreach (var item in Amount.Users)
                        {
                            var byuser = new AmountNotificationUser();
                            byuser.NotificationId = existe.id;
                            byuser.UserId = ctx.Users.Where(x => x.email == item).Select(x => x.Id).FirstOrDefault();

                            var existeuser = ctx.AmountNotificationUser.Where(x => x.NotificationId == recharge.id && x.UserId == byuser.Id).FirstOrDefault();
                            if (existeuser == null)
                            {

                                ctx.AmountNotificationUser.Add(byuser);
                            }
                            ctx.SaveChanges();
                        }
                    }
                }

                return true;
            }
            catch (Exception e)
            {
                return false;
            }
        }

        public AmountNotificationRequest GetRecharge(int IDRoom)
        {
            var recharge = new AmountNotificationRequest();
            try
            {

                using (var ctx = new Entities())
                {
                    recharge = ctx.AmountNotification.Where(x => x.IdRoom == IDRoom).Select(x => new AmountNotificationRequest
                    {
                        IdRoom = x.IdRoom,
                        AmountValue = x.AmountValue,
                        AutoRecharge = x.AutoRecharge,
                        AutoRechargeAmount = x.AutoRechargeAmount,
                        AutoRechargeAmountNotification = x.AutoRechargeAmountNotification,
                        Call = x.call,
                        IdCreditCard = x.IdCreditCard,
                        LongSms = x.long_sms,
                        ShortSms = x.short_sms,
                        Id = x.id
                    }).FirstOrDefault();
                    if (recharge != null)
                    {

                        recharge.Users = ctx.AmountNotificationUser.Where(x => x.NotificationId == recharge.Id).Select(x => x.UserId.ToString()).ToList();
                    }
                }
                return recharge;
            }
            catch (Exception e)
            {
                return null;
            }
        }
        #endregion

        public CampaignKPIResponse GetCampaignKPIByRoom(CampaignKPIRequest request)
        {
            try
            {
                using (var ctx = new Entities())
                {
                    var today = DateTime.Today;
                    var tomorrow = today.AddDays(1);
                    var now = DateTime.Now;

                    var campaignsQuery = ctx.Campaigns
                        .Where(c => c.RoomId == request.RoomId);

                    if (request.SmsType == 1)
                        campaignsQuery = campaignsQuery.Where(c => c.NumberType == 1);

                    if (request.SmsType == 2)
                        campaignsQuery = campaignsQuery.Where(c => c.NumberType == 2);

                    var campaignIds = campaignsQuery
                        .Select(c => c.Id)
                        .ToList();

                    int activeCampaigns = ctx.CampaignSchedules
                        .Where(s =>
                            campaignIds.Contains(s.CampaignId) &&
                            s.StartDateTime <= now &&
                            s.EndDateTime >= now
                        )
                        .Select(s => s.CampaignId)
                        .Distinct()
                        .Count();

                    // ===============================
                    // SMS ENVIADOS HOY
                    // ===============================
                    int sentToday = ctx.CampaignContactScheduleSend
                        .Count(s =>
                            campaignIds.Contains(s.CampaignId) &&
                            s.SentAt.HasValue &&
                            s.SentAt.Value >= today &&
                            s.SentAt.Value < tomorrow
                        );

                    // ===============================
                    // PROMEDIO SMS POR DÍA
                    // Basado únicamente en lo enviado hoy.
                    // Si hoy no hay envíos, regresa 0.
                    // ===============================
                    int averagePerDay = sentToday;

                    // Usuarios relacionados con la sala
                    var userIds = ctx.roomsbyuser
                        .Where(r => r.idRoom == request.RoomId)
                        .Select(r => r.idUser)
                        .Distinct()
                        .ToList();

                    // ===============================
                    // CONSUMO DE CRÉDITOS REAL
                    // enviados hoy * tarifa del cliente
                    // ===============================
                    decimal creditConsumption = 0;
                    decimal smsRate = 0;

                    var clientRate = (
                        from rbu in ctx.roomsbyuser
                        join u in ctx.Users on rbu.idUser equals u.Id
                        join c in ctx.clients on u.IdCliente equals c.id
                        where rbu.idRoom == request.RoomId
                        select new
                        {
                            c.RateForShort,
                            c.RateForLong
                        }
                    ).FirstOrDefault();

                    if (clientRate != null)
                    {
                        smsRate = request.SmsType == 1
                            ? Convert.ToDecimal(clientRate.RateForShort)
                            : Convert.ToDecimal(clientRate.RateForLong);

                        creditConsumption = sentToday * smsRate;
                    }

                    // ===============================
                    // ESTATUS DEL DÍA
                    // ===============================
                    var todaySends = ctx.CampaignContactScheduleSend
                        .Where(s =>
                            campaignIds.Contains(s.CampaignId) &&
                            s.SentAt.HasValue &&
                            s.SentAt.Value >= today &&
                            s.SentAt.Value < tomorrow
                        );

                    int delivered = todaySends.Count(s => s.Status == "1");

                    int responded = todaySends.Count(s =>
                        s.ResponseMessage != null &&
                        s.ResponseMessage != ""
                    );

                    int notDelivered = todaySends.Count(s => s.Status == "2");
                    int waiting = todaySends.Count(s => s.Status == "0");
                    int failed = todaySends.Count(s => s.Status == "4");
                    int rejected = 0;
                    int notSent = todaySends.Count(s => s.Status == "3");
                    int exception = todaySends.Count(s => s.Status == "5");

                    int total = delivered
                        + responded
                        + notDelivered
                        + waiting
                        + failed
                        + rejected
                        + notSent
                        + exception;

                    int receptionRate = total > 0
                        ? (int)Math.Round((double)responded * 100 / total)
                        : 0;

                    // ===============================
                    // CAMPAÑAS ACTIVAS
                    // ===============================
                    var campaigns = campaignsQuery
                        .Where(c =>
                            c.AutoStart &&
                            ctx.CampaignSchedules.Any(s =>
                                s.CampaignId == c.Id &&
                                s.StartDateTime <= now &&
                                s.EndDateTime >= now
                            )
                        )
                        .Select(c => new CampaignFullResponse
                        {
                            Id = c.Id,
                            Name = c.Name,
                            Message = c.Message,
                            UseTemplate = c.UseTemplate,
                            TemplateId = c.TemplateId,
                            AutoStart = c.AutoStart,
                            FlashMessage = c.FlashMessage,
                            CustomANI = c.CustomANI,
                            RecycleRecords = c.RecycleRecords,
                            NumberType = c.NumberType,
                            CreatedDate = c.CreatedDate,
                            StartDate = c.StartDate,

                            ShowSchedules = c.ShowSchedules,
                            ShowTestSend = c.ShowTestSend,
                            ShowRecordsManager = c.ShowRecordsManager,
                            ShowCharts = c.ShowCharts,

                            numeroInicial = ctx.CampaignContacts
                                .Count(cc => cc.CampaignId == c.Id),

                            numeroActual = ctx.CampaignContactScheduleSend
                                .Count(s => s.CampaignId == c.Id)
                        })
                        .ToList();

                    return new CampaignKPIResponse
                    {
                        ActiveCampaigns = activeCampaigns,
                        SentToday = sentToday,
                        AveragePerDay = averagePerDay,
                        CreditConsumption = creditConsumption,
                        Campaigns = campaigns,

                        DeliveredCount = delivered,
                        RespondedRecords = responded,
                        NotDeliveredCount = notDelivered,
                        WaitingCount = waiting,
                        FailedCount = failed,
                        RejectedCount = rejected,
                        NotSentCount = notSent,
                        ExceptionCount = exception,
                        TotalStatusCount = total,
                        ReceptionRate = receptionRate
                    };
                }
            }
            catch
            {
                return new CampaignKPIResponse();
            }
        }
        public UseResponse GetUsageByRoom(UseRequest request)
        {
            using (var ctx = new Entities())
            {
                int numberType = request.SmsType == "corto" ? 1 :
                                 request.SmsType == "largo" ? 2 : 0;

                string smsChannel = request.SmsType == "corto" ? "short_sms" :
                                    request.SmsType == "largo" ? "long_sms" : null;

                // Validación: para esta vista ya dependemos 100% del rango del front
                if (!request.StartDate.HasValue || !request.EndDate.HasValue)
                {
                    return new UseResponse
                    {
                        CreditsUsed = 0,
                        MessagesSent = 0,
                        TotalRecharges = 0,
                        LastRecharge = null,
                        ChartData = new List<ChartDataPoint>()
                    };
                }

                var startDate = request.StartDate.Value;
                var endDate = request.EndDate.Value;

                // Para generar los días de la gráfica usamos solo la fecha
                var chartStartDate = startDate.Date;
                var chartEndDate = endDate.Date;

                if (chartEndDate < chartStartDate)
                {
                    var tempDate = chartStartDate;
                    chartStartDate = chartEndDate;
                    chartEndDate = tempDate;

                    var tempDateTime = startDate;
                    startDate = endDate;
                    endDate = tempDateTime;
                }

                // Usuarios del room
                var userIds = ctx.roomsbyuser
                    .Where(r => r.idRoom == request.RoomId)
                    .Select(r => r.idUser)
                    .Distinct()
                    .ToList();

                // Si el filtro trae usuarios específicos, se usa ese
                if (request.UserIds != null && request.UserIds.Any())
                {
                    userIds = userIds
                        .Where(u => request.UserIds.Contains(u))
                        .ToList();
                }

                // Campañas del room según el tipo de número
                var campaignIds = ctx.Campaigns
                    .Where(c => c.RoomId == request.RoomId && c.NumberType == numberType)
                    .Select(c => c.Id)
                    .ToList();

                // Si el filtro trae campañas específicas, se usa ese
                if (request.CampaignIds != null && request.CampaignIds.Any())
                {
                    campaignIds = campaignIds
                        .Where(c => request.CampaignIds.Contains(c))
                        .ToList();
                }

                // Mensajes enviados con filtros
                var sentQuery = ctx.CampaignContactScheduleSend
                    .Where(s =>
                        campaignIds.Contains(s.CampaignId) &&
                        s.SentAt.HasValue &&
                        s.SentAt.Value >= startDate &&
                        s.SentAt.Value <= endDate
                    );

                int messagesSent = sentQuery.Count();

                // Por ahora 1 mensaje = 1 crédito
                decimal creditsUsed = messagesSent;

                // Recargas con filtros
                var rechargeQuery = ctx.CreditRecharge
                    .Where(cr =>
                        userIds.Contains(cr.idUser) &&
                        cr.Chanel == smsChannel &&
                        cr.RechargeDate >= startDate &&
                        cr.RechargeDate <= endDate
                    );

                decimal totalRecharges = rechargeQuery.Sum(cr => (decimal?)cr.quantityCredits) ?? 0;

                var lastRecharge = rechargeQuery
                    .OrderByDescending(cr => cr.RechargeDate)
                    .FirstOrDefault();

                var lastRechargeInfo = lastRecharge != null
                    ? new LastRechargeInfo
                    {
                        Credits = lastRecharge.quantityCredits,
                        Date = lastRecharge.RechargeDate.ToString("yyyy-MM-dd HH:mm:ss")
                    }
                    : null;

                // Agrupar envíos por día dentro del rango que vino del front
                var dailyCounts = sentQuery
                    .GroupBy(s => s.SentAt.Value.Date)
                    .Select(g => new
                    {
                        Date = g.Key,
                        Count = g.Count()
                    })
                    .ToList();

                var totalDays = (chartEndDate - chartStartDate).Days + 1;

                // Generar todos los días del rango, aunque tengan 0 envíos
                var chartData = Enumerable.Range(0, totalDays)
                    .Select(i => chartStartDate.AddDays(i))
                    .Select(date =>
                    {
                        var dayData = dailyCounts.FirstOrDefault(d => d.Date == date);

                        return new ChartDataPoint
                        {
                            Date = date.ToString("yyyy-MM-dd"),
                            Value = dayData?.Count ?? 0
                        };
                    })
                    .ToList();

                return new UseResponse
                {
                    CreditsUsed = creditsUsed,
                    MessagesSent = messagesSent,
                    TotalRecharges = totalRecharges,
                    LastRecharge = lastRechargeInfo,
                    ChartData = chartData
                };
            }
        }


        public List<CampaignItemResponse> GetCampaignsByRoom(int roomId, int smsType)
        {
            using (var ctx = new Entities())
            {
                return ctx.Campaigns
                    .Where(c => c.RoomId == roomId && c.NumberType == smsType)
                    .Select(c => new CampaignItemResponse
                    {
                        Id = c.Id,
                        Name = c.Name
                    })
                    .ToList();
            }
        }
        public List<CampaignItemResponse> GetallCampaignsByRoom(int roomId)
        {
            using (var ctx = new Entities())
            {
                return ctx.Campaigns
                    .Where(c => c.RoomId == roomId)
                    .Select(c => new CampaignItemResponse
                    {
                        Id = c.Id,
                        Name = c.Name
                    })
                    .ToList();
            }
        }


        public List<UserItemResponse> GetUsersByRoom(int roomId)
        {
            using (var ctx = new Entities())
            {
                return (from ru in ctx.roomsbyuser
                        join u in ctx.Users on ru.idUser equals u.Id
                        where ru.idRoom == roomId
                        select new UserItemResponse
                        {
                            Id = u.Id,
                            Name = u.firstName
                        }).ToList();
            }
        }


        public UserOnboardingStatusResponse GetOnboardingStatus(int idUser, string onboardingName)
        {
            try
            {
                using (var ctx = new Entities())
                {
                    var onboarding = ctx.UserOnboarding
                        .FirstOrDefault(x => x.idUser == idUser);

                    if (onboarding == null)
                    {
                        onboarding = new UserOnboarding
                        {
                            idUser = idUser,
                            roomSelector = false,
                            homeActions = false,
                            campaigns = false,
                            blacklist = false,
                            paymentSettings = false,
                            userAdministration = false,
                            campaignDemo = false,
                            createDate = DateTime.Now,
                            updateDate = null
                        };

                        ctx.UserOnboarding.Add(onboarding);
                        ctx.SaveChanges();
                    }

                    bool completed;

                    switch (onboardingName)
                    {
                        case "roomSelector":
                            completed = onboarding.roomSelector;
                            break;

                        case "homeActions":
                            completed = onboarding.homeActions;
                            break;

                        case "campaigns":
                            completed = onboarding.campaigns;
                            break;

                        case "blacklist":
                            completed = onboarding.blacklist;
                            break;

                        case "paymentSettings":
                            completed = onboarding.paymentSettings;
                            break;

                        case "userAdministration":
                            completed = onboarding.userAdministration;
                            break;

                        case "campaignDemo":
                            completed = onboarding.campaignDemo;
                            break;

                        default:
                            completed = true;
                            break;
                    }

                    return new UserOnboardingStatusResponse
                    {
                        idUser = idUser,
                        onboardingName = onboardingName,
                        completed = completed
                    };
                }
            }
            catch (Exception e)
            {
                log.Error(e.Message);

                return new UserOnboardingStatusResponse
                {
                    idUser = idUser,
                    onboardingName = onboardingName,
                    completed = true
                };
            }
        }
        public bool CompleteOnboarding(int idUser, string onboardingName)
        {
            try
            {
                using (var ctx = new Entities())
                {
                    var onboarding = ctx.UserOnboarding
                        .FirstOrDefault(x => x.idUser == idUser);

                    if (onboarding == null)
                    {
                        onboarding = new UserOnboarding
                        {
                            idUser = idUser,
                            roomSelector = false,
                            homeActions = false,
                            campaigns = false,
                            blacklist = false,
                            paymentSettings = false,
                            userAdministration = false,
                            campaignDemo = false,
                            createDate = DateTime.Now,
                            updateDate = null
                        };

                        ctx.UserOnboarding.Add(onboarding);
                        ctx.SaveChanges();
                    }

                    switch (onboardingName)
                    {
                        case "roomSelector":
                            onboarding.roomSelector = true;
                            break;

                        case "homeActions":
                            onboarding.homeActions = true;
                            break;

                        case "campaigns":
                            onboarding.campaigns = true;
                            break;

                        case "blacklist":
                            onboarding.blacklist = true;
                            break;

                        case "paymentSettings":
                            onboarding.paymentSettings = true;
                            break;

                        case "userAdministration":
                            onboarding.userAdministration = true;
                            break;

                        case "campaignDemo":
                            onboarding.campaignDemo = true;
                            break;

                        default:
                            return false;
                    }

                    onboarding.updateDate = DateTime.Now;

                    ctx.SaveChanges();
                    return true;
                }
            }
            catch (Exception e)
            {
                log.Error(e.Message);
                return false;
            }
        }

    }
}
