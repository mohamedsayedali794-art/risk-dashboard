import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, Service, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable, tap } from 'rxjs';
import { HistoryResponse } from '../../shared/models/singleclient';

@Injectable({
  providedIn: 'root'
})
export class Allpending {
    constructor(private http: HttpClient) {}

   
getOnboardingRequests( status: number|null,SortDirection:number|null,limitType: number | null, pageIndex: number, pageSize: number) {
     let params = new HttpParams()
    .set('PageNumber', pageIndex)
    .set('PageSize', pageSize);


  if (status !== null) {
    params = params.set('Status', status);
  }
  if (limitType !== null) {
    params = params.set('LimitType', limitType);
  }
  if(SortDirection !==null){
    params = params.set('SortDirection',SortDirection)
  }


  return this.http.get<any>(
    `${environment.baseUrl}risk/onboarding-requests`,
    { params}
  ).pipe(tap(res=>{
    const item = res.content?.totalCount
    this.count.set(item)
  }
    
  ));
}
count = signal<number>(0)
getSingleClient(id:string){
 return   this.http.get(`${environment.baseUrl}risk/onboarding-requests/${id}`)
}

AddNoteClient(onboardingId:string,formdata:any){
    return this.http.post(`${environment.baseUrl}risk/onboarding-requests/${onboardingId}/documents`,formdata)
}


AddquestionClient(onboardingId:string,data:any){
    return this.http.post(`${environment.baseUrl}risk/onboarding-requests/${onboardingId}/questions`,data)
}

getHistoryClient(onboardingId:string): Observable<HistoryResponse>{
  return this.http.get<HistoryResponse>(`${environment.baseUrl}risk/onboarding-requests/${onboardingId}/history`)
}
postMakerDecision(onboardingId:string,data:any){
return  this.http.post(`${environment.baseUrl}risk/onboarding-requests/${onboardingId}/maker-decision`,data)
}
}
