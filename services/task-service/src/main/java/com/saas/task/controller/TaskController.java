package com.saas.task.controller;

import com.saas.task.model.Task;
import com.saas.task.model.Subtask;
import com.saas.task.model.TaskStatus;
import com.saas.task.repository.TaskRepository;
import com.saas.task.repository.SubtaskRepository; // <-- Import statement
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    private final TaskRepository taskRepository;
    private final SubtaskRepository subtaskRepository;

    // Constructor Injection tracking both repositories
    public TaskController(TaskRepository taskRepository, SubtaskRepository subtaskRepository) {
        this.taskRepository = taskRepository;
        this.subtaskRepository = subtaskRepository;
    }

    @GetMapping
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<Task> createTask(@RequestBody Task task) {
        if (task.getStatus() == null) task.setStatus(TaskStatus.TODO);
        return ResponseEntity.ok(taskRepository.save(task));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Task> updateTaskStatus(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        Task task = taskRepository.findById(id).orElseThrow(() -> new RuntimeException("Task not found"));
        task.setStatus(TaskStatus.valueOf(payload.get("status")));
        return ResponseEntity.ok(taskRepository.save(task));
    }

    @PatchMapping("/{id}/assignee")
    public ResponseEntity<Task> updateTaskAssignee(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        Task task = taskRepository.findById(id).orElseThrow(() -> new RuntimeException("Task not found"));
        task.setAssigneeName(payload.get("assigneeName"));
        return ResponseEntity.ok(taskRepository.save(task));
    }

    @PostMapping("/{id}/subtasks")
    public ResponseEntity<Task> addSubtask(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        Task task = taskRepository.findById(id).orElseThrow(() -> new RuntimeException("Task not found"));
        Subtask subtask = Subtask.builder()
                .title(payload.get("title"))
                .completed(false)
                .task(task)
                .build();
        task.getSubtasks().add(subtask);
        return ResponseEntity.ok(taskRepository.save(task));
    }

    // NEW: Partial toggle mutation endpoint for single subtasks
    @PatchMapping("/subtasks/{subtaskId}")
    public ResponseEntity<Subtask> toggleSubtaskComplete(
            @PathVariable Long subtaskId, 
            @RequestBody Map<String, Boolean> payload) {
        
        Subtask subtask = subtaskRepository.findById(subtaskId)
                .orElseThrow(() -> new RuntimeException("Subtask entity not found"));
        
        subtask.setCompleted(payload.get("completed"));
        return ResponseEntity.ok(subtaskRepository.save(subtask));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id) {
        taskRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}