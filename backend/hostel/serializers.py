from rest_framework import serializers
from .models import NewApplication,Student,RoomChangeRequest, Room,RoomChangeRequest,Complaint,Attendance

class NewApplicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewApplication
        fields = '__all__'
        read_only_fields = ['student_id', 'password', 'date']

class StudentSerializer(serializers.ModelSerializer):
    student_photo = serializers.ImageField(use_url=True)
    result_file = serializers.FileField(use_url=True)

    class Meta:
        model = Student
        fields = '__all__'


# serializers.py


class RoomChangeRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = RoomChangeRequest
        fields = '__all__'

class RoomSerializer(serializers.ModelSerializer):
    class Meta:
        model = Room
        fields = '__all__'


class ComplaintSerializer(serializers.ModelSerializer):
    class Meta:
        model = Complaint
        fields = '__all__'

class AttendanceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Attendance
        fields = '__all__'