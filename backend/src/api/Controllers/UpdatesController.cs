using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Portfolio.Api.Domain.Entities;
using Portfolio.Api.Infrastructure.Data;

namespace Portfolio.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UpdatesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public UpdatesController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> getAll()
        {
            var updates = await _context.Updates.OrderByDescending(u => u.CreatedAt).ToListAsync();
            return Ok(updates);
        }

        [HttpPost]
        [Authorize]
        public async Task<IActionResult> create([FromBody] Update update)
        {
            _context.Updates.Add(update);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(getAll), new { id = update.Id }, update);
        }

        [HttpPut("{id}")]
        [Authorize]
        public async Task<IActionResult> update(int id, [FromBody] Update update)
        {
            if (id != update.Id) return BadRequest();

            _context.Entry(update).State = EntityState.Modified;
            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.Updates.Any(u => u.Id == id)) return NotFound();
                throw;
            }

            return NoContent();
        }

        [HttpDelete("{id}")]
        [Authorize]
        public async Task<IActionResult> delete(int id)
        {
            var update = await _context.Updates.FindAsync(id);
            if (update == null) return NotFound();

            _context.Updates.Remove(update);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
