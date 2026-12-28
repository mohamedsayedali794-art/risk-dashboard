import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { PendingActionsResponse } from '../../shared/models/pending-action';

@Injectable({
  providedIn: 'root'
})
export class Checkerservices {
    constructor(private http:HttpClient){}

    getallPendingAction(ActionType:number|null,SortDirection:number|null,): Observable<PendingActionsResponse> {
        let params = new HttpParams()
       

  if (ActionType !== null) {
    params = params.set('ActionType', ActionType);
  }
  if(SortDirection !==null){
    params = params.set('SortDirection',SortDirection)
  }

    return    this.http.get<PendingActionsResponse>(`${environment.baseUrl}risk/checker/pending-actions?PageIndex=1&PageSize=10`,{params})
    }

    getSingleClientAction(actionId:string){
        return this.http.get(`${environment.baseUrl}risk/checker/pending-actions/${actionId}`)
    }

    addNoteChecker(actionId:string,data:any){
        return this.http.post(`${environment.baseUrl}risk/checker/${actionId}/checker-decision`,data)
    }
}
