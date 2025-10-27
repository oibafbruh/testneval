import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private userSource = new BehaviorSubject<string | null>(null);
  currentUser$ = this.userSource.asObservable();


  login(username: string) {
    this.userSource.next(username);
  }

  logout() {
    this.userSource.next(null);
  }

}
