namespace Portfolio.Api.Domain.Entities
{
    public class JourneyItem
    {
        public int Id { get; set; }
        public string Grade { get; set; } = string.Empty;
        public string Institution { get; set; } = string.Empty;
        public string Score { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
        public string Period { get; set; } = string.Empty;
        public string Icon { get; set; } = string.Empty;
    }
}
