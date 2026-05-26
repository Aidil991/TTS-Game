import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface LevelProgress {
  level: number;
  completion: number;
  hintUsed: number;
  isFinished: boolean;
}

@Component({
  selector: 'app-level',
  templateUrl: './level.page.html',
  styleUrls: ['./level.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class LevelPage implements OnInit {

  levelList: number[] = [];
  levels: LevelProgress[] = [];

  constructor(private router: Router) { }

  ngOnInit() {
    this.generateLevels(6); // total level
    this.loadProgress();
  }

  ionViewWillEnter() {
    // refresh balik dari game
    this.loadProgress();
  }

  generateLevels(total: number) {
    this.levelList = Array.from({ length: total }, (_, i) => i + 1);
  }

  isUnlocked(level: number): boolean {
    if (level === 1) return true;

    return this.levels.some(l => l.level === level - 1 && l.isFinished);
  }

  loadProgress() {
    try {
      this.levels = JSON.parse(localStorage.getItem('levels') || '[]');
    } catch {
      this.levels = [];
    }
  }

  getLevelData(level: number): LevelProgress | undefined {
    return this.levels.find(l => l.level === level);
  }

  getCompletion(level: number): number {
    return this.getLevelData(level)?.completion || 0;
  }

  isFinished(level: number): boolean {
    return this.getLevelData(level)?.isFinished || false;
  }

  openLevel(level: number) {
    const active = document.activeElement as HTMLElement;
    if (active) active.blur(); // 🔥 WAJIB

    this.router.navigate(['/game', level]);
  }
}