package com.saas.task.controller;

import com.saas.task.model.Task;
import com.saas.task.model.TaskStatus;
import com.saas.task.repository.TaskRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    private final TaskRepository taskRepository;

    public TaskController(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    @GetMapping
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    @PostMapping("/placeholder-seed")
    public String seedPlaceholderTask() {
        // Quick transient testing fallback logic to ensure DB auto-mapping saves fields flawlessly
        Task debugTask = Task.builder()
                .title("Complete Phase 3 Tasks Architecture")
                .description("Build models and route via the unified API Gateway")
                .status(TaskStatus.IN_PROGRESS)
                .build();
        // Save the seeded task to database
        taskRepository.save(debugTask);
        // Note: For temporary direct seed isolation, we bypass the absolute project relation requirement
        // by making the database column nullable temporarily or seeding parent relations if needed.
        return "Task Service is communicating smoothly!";
    }
}