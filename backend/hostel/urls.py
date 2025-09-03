from django.urls import path, include
from hostel import views as v1


urlpatterns = [
    # Authentication
    path('login/', v1.login_user, name='login'),
    
    # Student Routes
    path('student/', include([
        path('dashboard/', v1.find_student_by_id, name='student_dashboard'),
        path('room-change-request/', v1.request_room_change, name='student_room_change_request'),
        path('submit-complaint/', v1.submit_complaint, name='student_submit_complaint'),
        path('available-rooms/', v1.available_rooms, name='student_available_rooms'),
    ])),
    
    # Admin Routes
    path('admin/', include([
        # Dashboard & Overview
        path('dashboard/', v1.get_all_students, name='admin_dashboard'),
        
        # Application Management
        path('applications/', v1.get_all_new_applications, name='admin_applications'),
        path('applications/add/', v1.add_new_application, name='admin_add_application'),
        path('applications/confirm/', v1.confirm_application, name='admin_confirm_application'),
        path('applications/reject/', v1.reject_application, name='admin_reject_application'),
        
        # Student Management
        path('students/', v1.get_all_students, name='admin_all_students'),
        path('students/find/', v1.find_student_by_id, name='admin_find_student'),
        path('students/find-by-room/', v1.find_students_by_room, name='admin_find_by_room'),
        path('students/update/<str:student_id>/', v1.update_student, name='admin_update_student'),
        path('students/delete/<str:student_id>/', v1.delete_student, name='admin_delete_student'),
        
        # Room Management
        path('rooms/available/', v1.available_rooms, name='admin_available_rooms'),
        path('rooms/change-requests/', v1.get_all_room_change_requests, name='admin_room_change_requests'),
        path('rooms/handle-change/', v1.handle_room_change_request, name='admin_handle_room_change'),
        
        # Complaint Management
        path('complaints/', v1.all_complaints, name='admin_complaints'),
        path('complaints/<int:complaint_id>/', v1.delete_complaint, name='admin_delete_complaint'),
        
        # Communication
        path('send-email/', v1.SendEmailView.as_view(), name='admin_send_email'),
    ])),
    
    # Legacy/Public Routes (for backward compatibility)
    path('new-applications/', v1.get_all_new_applications, name='legacy_new_applications'),
    path('new-applications/add/', v1.add_new_application, name='legacy_add_application'),
    path('available-rooms/', v1.available_rooms, name='legacy_available_rooms'),
    path('confirm-application/', v1.confirm_application, name='legacy_confirm_application'),
    path('reject-application/', v1.reject_application, name='legacy_reject_application'),
    path('find-student/', v1.find_student_by_id, name='legacy_find_student'),
    path('find-by-room/', v1.find_students_by_room, name='legacy_find_by_room'),
    path('newapp/', v1.newapp, name='legacy_newapp'),
    path('update-student/<str:student_id>/', v1.update_student, name='legacy_update_student'),
    path('delete-student/<str:student_id>/', v1.delete_student, name='legacy_delete_student'),
    path('request-room-change/', v1.request_room_change, name='legacy_room_change_request'),
    path('room-change-requests/', v1.get_all_room_change_requests, name='legacy_room_change_requests'),
    path('handle-room-change/', v1.handle_room_change_request, name='legacy_handle_room_change'),
    path('submit-complaint/', v1.submit_complaint, name='legacy_submit_complaint'),
    path('complaints/', v1.all_complaints, name='legacy_complaints'),
    path('complaints/<int:complaint_id>/', v1.delete_complaint, name='legacy_delete_complaint'),
    path('students/', v1.get_all_students, name='legacy_all_students'),
    path('send-email/', v1.SendEmailView.as_view(), name='legacy_send_email'),
]