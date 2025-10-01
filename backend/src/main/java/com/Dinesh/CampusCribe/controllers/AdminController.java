package com.Dinesh.CampusCribe.controllers;

import com.Dinesh.CampusCribe.Services.AdminService;
import com.Dinesh.CampusCribe.enums.Status;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }


    @PutMapping("/hostels/{id}/approval")
    public ResponseEntity<String> approveOrRejectHostel(
            @PathVariable Long id,
            @RequestParam String status) {
        String response = adminService.hostelApproval(status, id);
        return ResponseEntity.ok(response);
    }


    @DeleteMapping("/reviews/{reviewId}")
    public ResponseEntity<String> deleteReview(@PathVariable Long reviewId) {
        String response = adminService.dltReview(reviewId);
        return ResponseEntity.ok(response);
    }
}
