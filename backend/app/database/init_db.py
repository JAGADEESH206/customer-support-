from ..database.connection import engine, Base

# Create all tables
def init_db():
    """Initialize database by creating all tables"""
    Base.metadata.create_all(bind=engine)

if __name__ == "__main__":
    init_db()
    print("Database tables created successfully")