
from pydantic import BaseModel, Field


class Education(BaseModel):
    degree: str | None = None
    institution: str | None = None
    year: str | None = None


class Experience(BaseModel):
    job_title: str | None = None
    company: str | None = None
    duration: str | None = None
    responsibilities: list[str] = Field(default_factory=list)


class Project(BaseModel):
    name: str | None = None
    description: list[str] = Field(default_factory=list)


class CVProfile(BaseModel):
    full_name: str | None = None
    email: str | None = None
    phone: str | None = None
    professional_summary: str | None = None
    skills: list[str] = Field(default_factory=list)
    education: list[Education] = Field(default_factory=list)
    experience: list[Experience] = Field(default_factory=list)
    projects: list[Project] = Field(default_factory=list)


class JobDescriptionProfile(BaseModel):
    job_title: str | None = None
    company: str | None = None
    required_skills: list[str] = Field(default_factory=list)
    preferred_skills: list[str] = Field(default_factory=list)
    responsibilities: list[str] = Field(default_factory=list)
    qualifications: list[str] = Field(default_factory=list)


class JobMatchProfile(BaseModel):
    matching_skills: list[str] = Field(default_factory=list)
    missing_required_skills: list[str] = Field(default_factory=list)
    missing_preferred_skills: list[str] = Field(default_factory=list)
    match_percentage: float = 0.0
    suggestions: list[str] = Field(default_factory=list)


class CoverLetterResponse(BaseModel):
    cover_letter: str


class CoverLetterValidation(BaseModel):
    is_valid: bool
    unsupported_claims: list[str] = Field(default_factory=list)
    missing_requirements: list[str] = Field(default_factory=list)
    issues: list[str] = Field(default_factory=list)
    suggestions: list[str] = Field(default_factory=list)
