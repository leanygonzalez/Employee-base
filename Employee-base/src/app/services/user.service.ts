import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from '../models/user';

const API_URL = 'https://peticiones.online/api/users';

interface UserListResponse {
  results: User[];
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private http: HttpClient) {}

createUser(user: User): Observable<User> {
  return this.http.post<User>(API_URL, user);
}

updateUser(id: number, user: User): Observable<User> {
  return this.http.put<User>(`${API_URL}/${id}`, user);
}

  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${API_URL}/${id}`);
  }

  getUsers(): Observable<User[]> {
    return this.http.get<UserListResponse>(API_URL).pipe(
      map(resp => resp.results || [])
    );
  }

  getUser(id: number): Observable<User> {
    return this.http.get<User>(`${API_URL}/${id}`);
  }
}
