using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Portfolio.Api.Application.Services;
using Portfolio.Api.Infrastructure.Data;

namespace Portfolio.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class StatsController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IProjectService _projectService;

        public StatsController(AppDbContext context, IProjectService projectService)
        {
            _context = context;
            _projectService = projectService;
        }

        [HttpGet]
        public async Task<IActionResult> getStats()
        {
            var projectsCount = await _projectService.GetProjectsCountAsync();
            var blogsCount = await _context.Blogs.CountAsync();
            var skillsCount = await _context.Skills.CountAsync();
            var updatesCount = await _context.Updates.CountAsync();
            var journeyCount = await _context.JourneyItems.CountAsync();

            return Ok(new
            {
                projects = projectsCount,
                blogs = blogsCount,
                skills = skillsCount,
                updates = updatesCount,
                experience = journeyCount,
                certifications = 3
            });
        }
    }
}

