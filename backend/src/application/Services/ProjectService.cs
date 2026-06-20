using System.Collections.Generic;
using System.Threading.Tasks;
using Portfolio.Api.Domain.Entities;
using Portfolio.Api.Domain.Interfaces;

namespace Portfolio.Api.Application.Services
{
    public class ProjectService : IProjectService
    {
        private readonly IProjectRepository _repository;

        public ProjectService(IProjectRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<Project>> GetAllProjectsAsync()
        {
            return await _repository.GetAllAsync();
        }

        public async Task<Project?> GetProjectByIdAsync(int id)
        {
            return await _repository.GetByIdAsync(id);
        }

        public async Task<Project> CreateProjectAsync(Project project)
        {
            await _repository.AddAsync(project);
            return project;
        }

        public async Task<bool> UpdateProjectAsync(int id, Project project)
        {
            if (id != project.Id) return false;

            var exists = await _repository.ExistsAsync(id);
            if (!exists) return false;

            await _repository.UpdateAsync(project);
            return true;
        }

        public async Task<bool> DeleteProjectAsync(int id)
        {
            var project = await _repository.GetByIdAsync(id);
            if (project == null) return false;

            await _repository.DeleteAsync(project);
            return true;
        }

        public async Task<int> GetProjectsCountAsync()
        {
            return await _repository.CountAsync();
        }
    }
}
