package com.saas.analytics.model

import jakarta.persistence.*

@Entity
@Table(name = "project_performance")
class ProjectPerformance(
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long? = null,

    @Column(nullable = false)
    val projectId: Long,

    var completedTasksCount: Int = 0,
    var totalEffortHours: Double = 0.0,
    var performanceScore: Int = 100
)