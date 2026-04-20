import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { ENVIORMENT } from '../../enviorments/enviorment';
import { Router } from '@angular/router';

@Injectable({ 
  providedIn: 'root'
})
export class AuthService {

  private baseurl=ENVIORMENT.apiUrl;
  public loginStatus=new Subject<Boolean>(); // radio which actively tells if user loggs in or out!

  constructor(private http:HttpClient, private router:Router) { }

  // login request : generate token
  public generateToken(loginDta:any):Observable<any>{
    return this.http.post(`${this.baseurl}/jwt/generate-token`,loginDta,{withCredentials: true});
  }
  // get current user
  public getCurrentUser():Observable<any>{
    return this.http.get(`${this.baseurl}/auth/current-user`);
  }
  
  // save accessToken
  public loginUserSetToken(accessToken:string):boolean{
    localStorage.setItem('accessToken',accessToken);
    this.loginStatus.next(true);
    return true;
  }

  // get token from localstorage
  public getAccessToken():string | null{
    return localStorage.getItem('accessToken');
  }

  // Check if User is Logged In
  public isLoggedIn():boolean{
    let accessToken= this.getAccessToken();
    if(accessToken==null || accessToken==undefined || accessToken==''){
     
      return false;
    }
    return true;
  }

  // Set User Details in LocalStorage
  public setUser(user:any):void{
    localStorage.setItem('user',JSON.stringify(user));
    this.loginStatus.next(true);
  }

  // get user details
  public getUser():any{
    let user = localStorage.getItem("user");
    if(user!=null){
      return JSON.parse(user);
    }else{
      return null;
    }
  }

  // get user role
  public getUserRole():string[] {
  let user = this.getUser();
  return user?.roles||[];  
  } 
  // checks role of user
  public hasRole(role:string):boolean{
    return this.getUserRole().includes(role);
  }

  //get user image 
  public getUserProfile():string | null{
    const user=this.getUser();

    if(user!=null && user.profile){

      if(user.profile=='default.png'){
        return 'assets/default.png';
      }

      return `${this.baseurl}/images/profiles/${user.profile}`;
    }
    return null;
  }


   // logout remove refresh token from cookies.
  public logout():void{
     this.http.post(`${this.baseurl}/auth/signout`,{},{withCredentials:true}).subscribe({
      next:(response:any)=>{
        console.log(response);
        this.finishedLogout();
      },
      error:(error)=>{
        console.log(error);
        this.finishedLogout();
      }
     })
  }

  // logout
  public finishedLogout():void{
     localStorage.removeItem('accessToken');
     localStorage.removeItem('user');
     this.loginStatus.next(false);
     this.router.navigate(['/login']);
  }

  // update user!!
  public updateUser(user:any,file:File|null):Observable<any>{
    const formData=new FormData();
    formData.append('user',new Blob([JSON.stringify(user)],{ type: "application/json" }));
    if(file!=null){
    formData.append('file',file);
    }
    return this.http.put(`${this.baseurl}/auth/update-user`,formData);
  }

 
 // refresh token!!
  public generateRefreshToken():Observable<any>{
    // We send an empty body {}. The browser automatically attaches the HttpOnly cookie!
    return this.http.post(`${this.baseurl}/jwt/refresh-token`,{},{withCredentials:true});
  }

 // change password
 public changePassword(passwordData:any):Observable<any>{
    return this.http.post(`${this.baseurl}/auth/change-password`,passwordData);
 }

 // get public profile
 public getPublicProfile(uid:string|null):Observable<any>{
   return this.http.get(`${this.baseurl}/public/profile/${uid}`);
 }
  
}
