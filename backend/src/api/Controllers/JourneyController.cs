using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Portfolio.Api.Domain.Entities;
using Portfolio.Api.Infrastructure.Data;

namespace Portfolio.Api.Controllers
{
    [ApiController]
    [Route("api/journey")]
    public class JourneyController : ControllerBase
    {
        private readonly AppDbContext _context;

        public JourneyController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> getAll()
        {
            var items = await _context.JourneyItems.ToListAsync();
            return Ok(items);
        }

        [HttpPost]
        [Authorize]
        public async Task<IActionResult> create([FromBody] JourneyItem item)
        {
            _context.JourneyItems.Add(item);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(getAll), new { id = item.Id }, item);
        }

        [HttpPut("{id}")]
        [Authorize]
        public async Task<IActionResult> update(int id, [FromBody] JourneyItem item)
        {
            if (id != item.Id) return BadRequest();

            _context.Entry(item).State = EntityState.Modified;
            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.JourneyItems.Any(ji => ji.Id == id)) return NotFound();
                throw;
            }

            return NoContent();
        }

        [HttpDelete("{id}")]
        [Authorize]
        public async Task<IActionResult> delete(int id)
        {
            var item = await _context.JourneyItems.FindAsync(id);
            if (item == null) return NotFound();

            _context.JourneyItems.Remove(item);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
