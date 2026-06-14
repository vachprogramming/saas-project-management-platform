package com.saas.analytics.repository

import com.saas.analytics.model.ProjectPerformance
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.Optional

@Repository
interface PerformanceRepository : JpaRepository<ProjectPerformance, Long> {
    fun findByProjectId(projectId: Long): Optional<ProjectPerformance>
}