import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ENVIORMENT } from '../../enviorments/enviorment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthforgotpasswordService {

  baseurl=ENVIORMENT.apiUrl;

  constructor(private http:HttpClient) { }

  public sendOtp(email:string):Observable<any>{
    return this.http.post(`${this.baseurl}/forgot/send-otp`,email,{withCredentials : true});
  }

  public verifyOtp(enteredotp:string):Observable<any>{
    return this.http.post(`${this.baseurl}/forgot/verify-otp`,enteredotp,{
      withCredentials: true,
      headers: { 'Content-Type': 'text/plain' }
    });
  }

  public forgotPassword(passwordDta:any):Observable<any>{
    return this.http.post(`${this.baseurl}/forgot/forgot-password`,passwordDta,{withCredentials : true});
  }
}
