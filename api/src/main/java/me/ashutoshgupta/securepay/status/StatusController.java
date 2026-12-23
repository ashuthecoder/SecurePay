package me.ashutoshgupta.securepay.status;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** Lets the web app check that the API is running. */
@RestController
@RequestMapping("/api/status")
public class StatusController {

    @GetMapping
    public StatusResponse status() {
        return new StatusResponse("SecurePay", "up");
    }

    public record StatusResponse(String app, String status) {
    }
}
