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

    // CREATE: Add a completely new custom task
    @PostMapping
    public ResponseEntity<Task> createTask(@RequestBody Task task) {
        if (task.getStatus() == null) {
            task.setStatus(TaskStatus.TODO);
        }
        Task savedTask = taskRepository.save(task);
        return ResponseEntity.ok(savedTask);
    }

    // UPDATE STATUS: Partial mutation for column transitions
    @PatchMapping("/{id}/status")
    public ResponseEntity<Task> updateTaskStatus(
            @PathVariable Long id, 
            @RequestBody Map<String, String> payload) {
        
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Target task not found"));
        
        String statusString = payload.get("status");
        task.setStatus(TaskStatus.valueOf(statusString));
        
        return ResponseEntity.ok(taskRepository.save(task));
    }

    // DELETE: Permanently wipe a task record out
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Target task not found"));
        taskRepository.delete(task);
        return ResponseEntity.noContent().build();
    }
}