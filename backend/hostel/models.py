from django.db import models
import uuid
from datetime import date

class NewApplication(models.Model):
    student_id = models.CharField(max_length=20, unique=True, editable=False)
    password = models.CharField(max_length=20, unique=True)
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=15, unique=True)
    result_file = models.FileField(upload_to='results/')
    student_photo = models.ImageField(upload_to='photos/')
    percentage_12th = models.FloatField()
    date = models.DateField(default=date.today)

    def save(self, *args, **kwargs):
        if not self.student_id:
            self.student_id = f"STD{uuid.uuid4().hex[:8].upper()}"
        if not self.password:
            self.password = uuid.uuid4().hex[:8]
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


# 🚀 Student Table
class Student(models.Model):
    student_id = models.CharField(max_length=20, unique=True, editable=False)
    password = models.CharField(max_length=20, unique=True)
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=15, unique=True)
    result_file = models.FileField(upload_to='results/')
    student_photo = models.ImageField(upload_to='photos/')
    percentage_12th = models.FloatField()
    room_number = models.CharField(max_length=10, default='Not Assigned')
    fee_status = models.CharField(max_length=20, default='pending')
    date = models.DateField(default=date.today)

    def save(self, *args, **kwargs):
        if not self.student_id:
            self.student_id = f"STD{uuid.uuid4().hex[:8].upper()}"
        if not self.password:
            self.password = uuid.uuid4().hex[:8]
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.name} ({self.student_id})"
    

class Room(models.Model):
    room_number = models.CharField(max_length=10, unique=True)
    capacity = models.PositiveIntegerField()
    vacancy = models.PositiveIntegerField()

    def __str__(self):
        return f"Room {self.room_number} (Vacancy: {self.vacancy})"


class RoomChangeRequest(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('declined', 'Declined'),
    ]

    student_id = models.CharField(max_length=100)
    requested_room_number = models.CharField(max_length=100)
    date = models.DateField(auto_now_add=True)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='pending')

    def __str__(self):
        return f"{self.student_id} requested {self.requested_room_number} ({self.status})"


class Complaint(models.Model):
    student_id = models.CharField(max_length=50)
    complaint_text = models.TextField()
    date = models.DateTimeField(auto_now_add=True)



class Attendance(models.Model):
    student_id = models.CharField(max_length=50)
    date = models.DateField()
    breakfast = models.BooleanField(default=False)
    lunch = models.BooleanField(default=False)
    dinner = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.student_id} - {self.date}"   