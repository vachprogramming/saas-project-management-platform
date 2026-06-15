package com.saas.task.controller;

import com.saas.task.model.Task;
import com.saas.task.model.TaskStatus;
import com.saas.task.repository.TaskRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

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
        Task debugTask = Task.builder()
                .title("Complete Phase 7 Kanban Engine")
                .description("Map reactive state distributions across multiple columns")
                .status(TaskStatus.TODO)
                .build();
        
        taskRepository.save(debugTask);
        return "Seeded a new task to your Kanban columns!";
    }

    // Dynamic partial mutation update method
    @PatchMapping("/{id}/status")
    public ResponseEntity<Task> updateTaskStatus(
            @PathVariable Long id, 
            @RequestBody Map<String, String> payload) {
        
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Target task not found"));
        
        String statusString = payload.get("status");
        TaskStatus newStatus = TaskStatus.valueOf(statusString);
        
        task.setStatus(newStatus);
        Task updatedTask = taskRepository.save(task);
        
        return ResponseEntity.ok(updatedTask);
    }
}