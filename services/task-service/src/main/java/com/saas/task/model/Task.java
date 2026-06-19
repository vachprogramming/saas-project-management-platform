package com.saas.task.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "tasks")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Task {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    private TaskStatus status; // BACKLOG, TODO, IN_PROGRESS, DONE

    // NEW PORTFOLIO FIELDS
    private String assigneeName;
    private String sprint; // e.g., "Week 1", "Week 2"

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id", nullable = true) // Made nullable temporarily for easier development seeding
    private Project project;
}