using System;
using System.Collections.Generic;

namespace Contract.Response
{
    public class TestSmsReportResponse
    {
        public List<TestSmsReportItem> TestSmsReportList { get; set; } = new();
        public int TotalCount { get; set; }
        public int TotalXPage { get; set; }
    }

    public class TestSmsReportItem
    {
        public int Id { get; set; }
        public string ToNumber { get; set; } = string.Empty;
        public string? FromNumber { get; set; }
        public string? Message { get; set; }
        public int? TemplateId { get; set; }
        public int UserId { get; set; }
        public string UserName { get; set; } = string.Empty;
        public string UserEmail { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
        public string? ResponseMessage { get; set; }
        public DateTime CreatedAt { get; set; }
        public string? IdBackBone { get; set; }
        public int? RoomId { get; set; }
        public bool Concatenated { get; set; }
        public bool SpecialCharacters { get; set; }
    }
}
