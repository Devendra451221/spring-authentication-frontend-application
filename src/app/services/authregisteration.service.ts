import { HttpClient } from '@angular/common/http';
import { ENVIRONMENT_INITIALIZER, Injectable } from '@angular/core';
import { ENVIORMENT } from '../../enviorments/enviorment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthregisterationService {

   baseurl=ENVIORMENT.apiUrl;
  constructor(private http:HttpClient) { }
  
  public createUser(user:any,selectedFile:File | null):Observable<any>{
     const formData=new FormData();
     formData.append('user',new Blob([JSON.stringify(user)],{ type: "application/json" }));
     if(selectedFile!=null){
      formData.append('file',selectedFile);
     }

     return this.http.post(`${this.baseurl}/auth/signup`,formData);
  } 

  public sendOtp(email:string):Observable<any>{
    return this.http.post(`${this.baseurl}/auth/send-otp`,email,{withCredentials : true});
  }

  public verifyOtp(otp:string):Observable<any>{
    return this.http.post(`${this.baseurl}/auth/verify-otp`,otp,{
      withCredentials: true,
      headers: { 'Content-Type': 'text/plain' }
    });
  }
  
}
