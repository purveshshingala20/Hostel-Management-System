from rest_framework import viewsets
from .models import NewApplication, Student, Room,Complaint,Attendance
from .serializers import NewApplicationSerializer,StudentSerializer,RoomChangeRequestSerializer,AttendanceSerializer,RoomChangeRequest,ComplaintSerializer
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
import requests
from django.db import IntegrityError
from django.views.decorators.csrf import csrf_exempt
from datetime import datetime
from django.core.mail import send_mail
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status   

class SendEmailView (APIView):  
    def post(self, request):
        name = request.data.get('name')
        email = request.data.get('email')
        message = request.data.get('message')
        is_confirmed = request.data.get('is_confirmed')
        if is_confirmed:
            full_message = message
        else:
            full_message = "Hey there! Thank you for your application. Your application has been rejected. Please try again later."
        try:
            send_mail(
                subject="Hostel Application Confirmation" if is_confirmed else "Hostel Application Rejection",
                message=full_message,
                from_email='purveshshingala96@gmail.com',
                recipient_list=[email],  # or any recipient
                fail_silently=False,
            )
            return Response({'message': 'Email sent'}, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['POST'])
def add_new_application(request):
    email = request.data.get('email')
    phone = request.data.get('phone')

    if Student.objects.filter(email=email).exists() or NewApplication.objects.filter(email=email).exists():
        return Response({'error': 'Email is already registered.'}, status=400)
    if Student.objects.filter(phone=phone).exists() or NewApplication.objects.filter(phone=phone).exists():
        return Response({'error': 'Phone number is already registered.'}, status=400)

    serializer = NewApplicationSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)
    return Response(serializer.errors, status=400)

@api_view(['GET'])
def get_all_new_applications(request):
    applications = NewApplication.objects.all()
    serializer = NewApplicationSerializer(applications, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def newapp(request):
    applications = NewApplication.objects.all()
    serializer = NewApplicationSerializer(applications, many=True)
    return Response(serializer.data)

@api_view(['POST'])
def login_user(request):
    id = request.data.get('id')
    password = request.data.get('password')
    
    try:
        # First check if it's an admin login
        if id == 'admin' and password == 'admin123':
            return Response({
                'role': 'admin',
                'message': 'Admin login successful'
            })
        
        # Check if it's a student login
        student = Student.objects.get(student_id=id, password=password)
        return Response({
            'role': 'student',
            'student_id': student.student_id,
            'message': 'Student login successful'
        })
        
    except Student.DoesNotExist:
        return Response({
            'error': 'Invalid credentials'
        }, status=400)

@api_view(['POST'])
def confirm_application(request):
    student_id = request.data.get('student_id')
    room_number = request.data.get('room_number')
    
    try:
        # Get the application
        application = NewApplication.objects.get(student_id=student_id)
        room = Room.objects.get(room_number=room_number)

        if Student.objects.filter(phone=application.phone).exists():
            return Response({'error': 'A student with this phone number already exists.'}, status=400)
        if Student.objects.filter(student_id=application.student_id).exists():
            return Response({'error': 'A student with this student ID already exists.'}, status=400)
        if Student.objects.filter(email=application.email).exists():
            return Response({'error': 'A student with this email already exists.'}, status=400)

        Student.objects.create(
            student_id=application.student_id,
            password=application.password,
            name=application.name,
            email=application.email,
            phone=application.phone,
            result_file=application.result_file,
            student_photo=application.student_photo,
            percentage_12th=application.percentage_12th,
            room_number=room.room_number,
            fee_status="pending",
            date=application.date
        )

        room.vacancy -= 1
        room.save()

        application.delete()

        return Response({'message': 'Application confirmed and moved to student list'}, status=200)

    except NewApplication.DoesNotExist:
        return Response({'error': 'Application not found'}, status=404)
    except Room.DoesNotExist:
        return Response({'error': 'Room not found'}, status=404)
    except IntegrityError as e:
        return Response({'error': f'Integrity error: {str(e)}'}, status=400)

@api_view(['GET'])
def available_rooms(request):
    rooms = Room.objects.filter(vacancy__gt=0)
    return Response([{'room_number': room.room_number, 'vacancy': room.vacancy} for room in rooms])

@api_view(['POST'])
def reject_application(request):
    student_id = request.data.get('student_id')
    
    try:
        application = NewApplication.objects.get(student_id=student_id)
        application.delete()
        return Response({'message': 'Application rejected and deleted successfully'})
    except NewApplication.DoesNotExist:
        return Response({'error': 'Application not found'}, status=404)

@api_view(['GET'])
def find_student_by_id(request):
    student_id = request.GET.get('student_id')
    try:
        student = Student.objects.get(student_id=student_id)
        serializer = StudentSerializer(student)
        return Response(serializer.data)
    except Student.DoesNotExist:
        return Response({'error': 'Student not found'}, status=404)

@api_view(['GET'])
def find_students_by_room(request):
    room_number = request.GET.get('room_number')
    students = Student.objects.filter(room_number=room_number)
    serializer = StudentSerializer(students, many=True)
    return Response(serializer.data)

@api_view(['PUT'])
def update_student(request, student_id):
    try:
        student = Student.objects.get(student_id=student_id)
        serializer = StudentSerializer(student, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)
    except Student.DoesNotExist:
        return Response({'error': 'Student not found'}, status=404)

@api_view(['GET'])
def get_all_students(request):
    students = Student.objects.all()
    serializer = StudentSerializer(students, many=True)
    return Response(serializer.data)

@csrf_exempt
@api_view(['DELETE'])
def delete_student(request, student_id):
    try:
        student = Student.objects.get(student_id=student_id)

        # Free up the room vacancy if assigned
        try:
            room = Room.objects.get(room_number=student.room_number)
            room.vacancy += 1
            room.save()
        except Room.DoesNotExist:
            pass  # If no room exists, skip

        # Delete all related records
        RoomChangeRequest.objects.filter(student_id=student_id).delete()
        Complaint.objects.filter(student_id=student_id).delete()
        Attendance.objects.filter(student_id=student_id).delete()

        # Finally delete the student
        student.delete()

        return Response({'message': 'Student and all related records deleted successfully'})

    except Student.DoesNotExist:
        return Response({'error': 'Student not found'}, status=404)


# -------------------------
# ROOM CHANGE REQUESTS
# -------------------------

@api_view(['POST'])
def request_room_change(request):
    student_id = request.data.get('student_id')
    requested_room_number = request.data.get('requested_room_number')

    if not student_id or not requested_room_number:
        return Response({"error": "student_id and requested_room_number are required."}, status=400)

    serializer = RoomChangeRequestSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({"message": "Room change request submitted successfully"}, status=201)
    return Response(serializer.errors, status=400)


@api_view(['GET'])
def get_all_room_change_requests(request):
    requests = RoomChangeRequest.objects.all()
    serializer = RoomChangeRequestSerializer(requests, many=True)
    return Response(serializer.data)


@api_view(['POST'])
def handle_room_change_request(request):
    student_id = request.data.get('student_id')
    new_room_number = request.data.get('new_room_number')
    action = request.data.get('action')

    try:
        student = Student.objects.get(student_id=student_id)
        request_obj = RoomChangeRequest.objects.get(student_id=student_id)
    except:
        return Response({"error": "Invalid student or request"}, status=400)

    if action == 'accept':
        old_room = Room.objects.get(room_number=student.room_number)
        new_room = Room.objects.get(room_number=new_room_number)

        if new_room.vacancy <= 0:
            return Response({"error": "Selected room is full"}, status=400)

        student.room_number = new_room_number
        student.save()

        old_room.vacancy += 1
        new_room.vacancy -= 1
        old_room.save()
        new_room.save()

    request_obj.delete()
    return Response({"message": f"Request {action}ed successfully"})


# -------------------------
# COMPLAINTS
# -------------------------

@api_view(['POST'])
def submit_complaint(request):
    serializer = ComplaintSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({"message": "Complaint submitted successfully"}, status=201)
    return Response(serializer.errors, status=400)


@api_view(['GET'])
def all_complaints(request):
    complaints = Complaint.objects.all().order_by('-date')
    serializer = ComplaintSerializer(complaints, many=True)
    return Response(serializer.data)


@api_view(['DELETE'])
def delete_complaint(request, complaint_id):
    try:
        complaint = Complaint.objects.get(id=complaint_id)
        complaint.delete()
        return Response({'message': 'Complaint deleted successfully'})
    except Complaint.DoesNotExist:
        return Response({'error': 'Complaint not found'}, status=404)