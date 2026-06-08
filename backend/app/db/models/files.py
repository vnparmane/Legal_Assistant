import uuid
from sqlalchemy import Column, String, DateTime, JSON, ForeignKey, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database import Base


class File(Base):
    __tablename__ = "files"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    case_id = Column(UUID(as_uuid=True), ForeignKey("cases.id", ondelete="CASCADE"))
    original_filename = Column(String, nullable=False)
    stored_path = Column(String, nullable=False)  # relative to UPLOAD_DIR
    mime_type = Column(String)
    file_size = Column(Integer)  # bytes

    case = relationship("Case", back_populates="files")