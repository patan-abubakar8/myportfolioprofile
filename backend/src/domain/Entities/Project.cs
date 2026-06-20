namespace Portfolio.Api.Domain.Entities
{
    public class Project
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Category { get; set; } = string.Empty;
        public string Icon { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Tags { get; set; } = string.Empty;
        public string LinkText { get; set; } = string.Empty;
        public string LinkUrl { get; set; } = string.Empty;
    }
}
