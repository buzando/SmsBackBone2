using System;
using System.Collections.Generic;

namespace Contract.Request
{
    public class TestSmsReportRequest
    {
        public int RoomId { get; set; }
        public string? StartDate { get; set; }
        public string? EndDate { get; set; }
        public List<int>? UserIds { get; set; }
        public int Page { get; set; } = 1;
    }
}
