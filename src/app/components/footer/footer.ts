import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrls: ['./footer.css']
})
export class FooterComponent implements OnInit {
  profile: any;
  currentYear = new Date().getFullYear();

  constructor(private dataService: DataService) { }

  ngOnInit() {
    this.profile = this.dataService.getProfile();
  }
}
