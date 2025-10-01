package com.Dinesh.CampusCribe.Services;

import com.Dinesh.CampusCribe.Exceptions.HostelNotFoundException;
import com.Dinesh.CampusCribe.Reposiories.HostelRepo;
import com.Dinesh.CampusCribe.Reposiories.OwnerRepo;
import com.Dinesh.CampusCribe.Reposiories.ReviewsRepo;
import com.Dinesh.CampusCribe.enums.Status;
import com.Dinesh.CampusCribe.models.Hostel;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AdminService {

    private final HostelRepo hostelRepo;
    private final ReviewsRepo reviewsRepo;
    @Autowired
    public AdminService( HostelRepo hostelRepo, ReviewsRepo reviewsRepo){
        this.hostelRepo=hostelRepo;

        this.reviewsRepo=reviewsRepo;
    }

    public String hostelApproval(String status,Long Id){
        Hostel hostel=hostelRepo.findById(Id).orElseThrow(()-> new HostelNotFoundException("hostel not found by id"));
        if(status.equals("Approved")){

            hostel.setStatus(Status.APPROVED);
            hostelRepo.save(hostel);
            return "hostel approved";
        }
        else if(status.equals("Rejected")){
            hostel.setStatus(Status.REJECTED);
            hostelRepo.save(hostel);
            return "hostel rejected";
        }
        return "hostel Pending";
    }
    public String dltReview(Long reviewId){
        reviewsRepo.deleteById(reviewId);
        return "Deleted";
    }

}
