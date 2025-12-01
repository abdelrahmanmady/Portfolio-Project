import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService, Experience } from '../../services/data';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrls: ['./experience.css']
})
export class ExperienceComponent implements OnInit {
  experience: Experience[] = [];

  constructor(private dataService: DataService) { }

  ngOnInit() {
    this.experience = this.dataService.getExperience();
  }
}
