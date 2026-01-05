package com.example.application.model;

public class ClinicInfo {
    private String clinicName;
    private String tagline;
    private String description;

    public ClinicInfo(String clinicName, String tagline, String description) {
        this.clinicName = clinicName;
        this.tagline = tagline;
        this.description = description;
    }

	public String getClinicName() {
		return clinicName;
	}

	public void setClinicName(String clinicName) {
		this.clinicName = clinicName;
	}

	public String getTagline() {
		return tagline;
	}

	public void setTagline(String tagline) {
		this.tagline = tagline;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

    
}
