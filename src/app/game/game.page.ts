import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { AlertController } from '@ionic/angular';

interface Cell {
  row: number;
  col: number;
  letter: string;
  userInput: string;
  isCorrect: boolean;
  isBlink: boolean;
  isHint?: boolean;
}

interface Question {
  clue: string;
  answer: string;
  direction: 'horizontal' | 'vertical';
  row: number;
  col: number;
}

@Component({
  selector: 'app-game',
  templateUrl: './game.page.html',
  styleUrls: ['./game.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule],
})
export class GamePage implements OnInit {

  grid: Cell[][] = [];
  questions: Question[] = [];

  selectedRow: number | null = null;
  selectedCol: number | null = null;

  activeDirection: 'horizontal' | 'vertical' = 'horizontal';

  lastClickedCell: any = null;

  calculateGridSize(): number { let maxRow = 0; let maxCol = 0; for (let q of this.questions) { for (let i = 0; i < q.answer.length; i++) { const r = q.direction === 'horizontal' ? q.row : q.row + i; const c = q.direction === 'horizontal' ? q.col + i : q.col; if (r > maxRow) maxRow = r; if (c > maxCol) maxCol = c; } } return Math.max(maxRow, maxCol) + 1; }

  selectedCell: any = null;
  levels: any = {
    1: [
      //horizontal
      { clue: 'Ibukota Indonesia', answer: 'JAKARTA', direction: 'horizontal', row: 0, col: 0 },
      { clue: 'Waktu tertentu yang berkaitan dengan kondisi iklim.', answer: 'MUSIM', direction: 'horizontal', row: 2, col: 0 },
      { clue: 'Antonim dari kalimat sempit', answer: 'LUAS', direction: 'horizontal', row: 4, col: 2 },
      { clue: 'Bahasa Inggris nya garasi', answer: 'GARAGE', direction: 'horizontal', row: 7, col: 1 },
      { clue: 'Kondisi tidak enak badan', answer: 'SAKIT', direction: 'horizontal', row: 9, col: 1 },
      { clue: 'Logam mulia berwarna kuning', answer: 'EMAS', direction: 'horizontal', row: 5, col: 5 },
      { clue: 'Ketuhanan yang maha ___', answer: 'ESA', direction: 'horizontal', row: 2, col: 6 },

      // vertical
      { clue: 'Minuman herbal tradisional', answer: 'JAMU', direction: 'vertical', row: 0, col: 0 },
      { clue: 'Apa yang dirasakan saat janji dibatalkan', answer: 'KESAL', direction: 'vertical', row: 0, col: 2 },
      { clue: 'Hutan lebat', answer: 'RIMBA', direction: 'vertical', row: 0, col: 4 },
      { clue: 'Sifat berani', answer: 'TEGAS', direction: 'vertical', row: 5, col: 1 },
      { clue: 'Lama hidup', answer: 'UMUR', direction: 'vertical', row: 4, col: 3 },
      { clue: 'Panas & persaingan', answer: 'SENGIT', direction: 'vertical', row: 4, col: 5 },
      { clue: 'Lambang silikon', answer: 'SI', direction: 'vertical', row: 5, col: 8 },
      { clue: 'Kegiatan ekonomi', answer: 'USAHA', direction: 'vertical', row: 1, col: 7 },
    ],
    2: [
      // vertical
      { clue: 'Pulau tebesar di indonesia', answer: 'KALIMANTAN', direction: 'vertical', row: 0, col: 0 },
      { clue: 'Makanan Pokok penduduk Asia', answer: 'NASI', direction: 'vertical', row: 0, col: 4 },
      { clue: 'Bahasa indonesia nya "monday"', answer: 'SENIN', direction: 'vertical', row: 2, col: 6 },
      { clue: 'Tata krama/sopan santun', answer: 'ETIKA', direction: 'vertical', row: 2, col: 8 },
      { clue: 'Alat penerang tradisional dari bambu', answer: 'OBOR', direction: 'vertical', row: 6, col: 5 },
      { clue: 'Mata (bahasa arab/istilah puitis)', answer: 'AIN', direction: 'vertical', row: 0, col: 9 },
      { clue: '____ maraton', answer: 'LARI', direction: 'vertical', row: 6, col: 2 },
      { clue: 'Ucapan perpisahan dalam bahasa inggris', answer: 'BYE', direction: 'vertical', row: 4, col: 3 },

      //horizontal
      { clue: 'Hewan yang sering di pelihara selain Anjing', answer: 'KUCING', direction: 'horizontal', row: 0, col: 0 },
      { clue: 'Orang yang membantu pekerjaan orang lain', answer: 'ASISTEN', direction: 'horizontal', row: 2, col: 3 },
      { clue: 'Buah kuning yang rasa nya sangat masam', answer: 'LEMON', direction: 'horizontal', row: 6, col: 2 },
      { clue: 'Lawan kata "turun"', answer: 'NAIK', direction: 'horizontal', row: 4, col: 6 },
      { clue: 'Benda yang dilempar, ditendang, dipukul dalam olahraga', answer: 'BOLA', direction: 'horizontal', row: 8, col: 4 },
      { clue: 'Permohonan kepada tuhan', answer: 'DOA', direction: 'horizontal', row: 0, col: 7 },
      { clue: 'singkatan senyawa natrium lodida', answer: 'NAI', direction: 'horizontal', row: 9, col: 0 },
    ],
    3: [
      //horizontal
      { clue: 'Lawan kata "Tinggi', answer: 'PENDEK', direction: 'horizontal', row: 0, col: 0 },
      { clue: 'Lawan kata "Tiada"', answer: 'ADA', direction: 'horizontal', row: 4, col: 0 },
      { clue: 'Tanaman penghasil beras', answer: 'PADI', direction: 'horizontal', row: 2, col: 4 },
      { clue: 'Bahasa inggris nya "buku" ', answer: 'BOOK', direction: 'horizontal', row: 6, col: 5 },
      { clue: 'Tidak lagi muda', answer: 'TUA', direction: 'horizontal', row: 4, col: 4 },
      { clue: 'Zat cair yang diminum manusia', answer: 'AIR', direction: 'horizontal', row: 6, col: 1 },
      { clue: 'Hewan gurun berpunuk', answer: 'UNTA', direction: 'horizontal', row: 9, col: 3 },

      { clue: 'Hewan pemakan bambu', answer: 'PANDA', direction: 'vertical', row: 0, col: 0 },
      { clue: 'sikap peduli dengan merasakan apa yang dialami orang lain', answer: 'EMPATI', direction: 'vertical', row: 0, col: 4 },
      { clue: 'Bagian dari naskah drama', answer: 'DIALOG', direction: 'vertical', row: 2, col: 6 },
      { clue: 'Bahasa indonesia nya "fire" ', answer: 'API', direction: 'vertical', row: 4, col: 2 },
      { clue: 'Nomor induk kependudukan (singkatan)', answer: 'NIK', direction: 'vertical', row: 0, col: 2 },
      { clue: 'Zat berbahaya  yang bisa membunuh', answer: 'RACUN', direction: 'vertical', row: 6, col: 3 },
      { clue: 'Buah khas timur tengah', answer: 'KURMA', direction: 'vertical', row: 6, col: 8 },
      { clue: 'Rasa seperti garam', answer: 'ASIN', direction: 'vertical', row: 6, col: 1 },
    ],
    4: [
      //vertical
      { clue: 'Hewan berkantung dari australia', answer: 'KANGGURU', direction: 'vertical', row: 0, col: 0 },
      { clue: 'Lauk khas indonesia dari kedelai', answer: 'TEMPE', direction: 'vertical', row: 1, col: 3 },
      { clue: 'Wadah untuk minum', answer: 'GELAS', direction: 'vertical', row: 5, col: 2 },
      { clue: 'Masakan manis dari nangka', answer: 'GUDEG', direction: 'vertical', row: 3, col: 6 },
      { clue: 'Hewan yang hidup di air', answer: 'IKAN', direction: 'vertical', row: 7, col: 4 },
      { clue: 'Benda yang menyala saat dibakar', answer: 'LILIN', direction: 'vertical', row: 3, col: 8 },
      { clue: 'Aroma yang tercium', answer: 'BAU', direction: 'vertical', row: 1, col: 7 },
      { clue: 'Kata tanya', answer: 'APA', direction: 'vertical', row: 1, col: 9 },

      //horizontal
      { clue: 'Benda untuk membantu pekerjaan', answer: 'ALAT', direction: 'horizontal', row: 1, col: 0 },
      { clue: 'Bahasa inggris nya "dorongan/keinginan"', answer: 'URGE', direction: 'horizontal', row: 5, col: 0 },
      { clue: 'Bahasa inggris nya "berbohong"', answer: 'LYING', direction: 'horizontal', row: 7, col: 2 },
      { clue: 'Alat untuk memukul paku', answer: 'PALU', direction: 'horizontal', row: 4, col: 3 },
      { clue: 'Singkatan dari "sekolah menengah atas" ', answer: 'SMA', direction: 'horizontal', row: 9, col: 2 },
      { clue: 'Pemanis makanan', answer: 'GULA', direction: 'horizontal', row: 3, col: 6 },
      { clue: 'Mengubah atau memperbaiki tulisan/gambar', answer: 'EDIT', direction: 'horizontal', row: 6, col: 6 },

    ],
    5: [
      //horizontal
      { clue: 'Alat untuk mengolah data', answer: 'KOMPUTER', direction: 'horizontal', row: 0, col: 0 },
      { clue: 'Tubuh manusia', answer: 'BADAN', direction: 'horizontal', row: 2, col: 3 },
      { clue: 'Lawan kata "turun"', answer: 'NAIK', direction: 'horizontal', row: 5, col: 5 },
      { clue: 'Singkatan dari air susu ibu', answer: 'ASI', direction: 'horizontal', row: 3, col: 0 },
      { clue: 'Minuman dari sapi', answer: 'SUSU', direction: 'horizontal', row: 4, col: 2 },
      { clue: 'Bahan untuk membuat pakaian', answer: 'KAIN', direction: 'horizontal', row: 7, col: 0 },
      { clue: 'Kata ganti orang pertama', answer: 'AKU', direction: 'horizontal', row: 1, col: 7 },

      //vertical
      { clue: 'Digunakan sepeda untuk menggerakkan roda', answer: 'RANTAI', direction: 'vertical', row: 0, col: 7 },
      { clue: 'Bagian tumbuhan', answer: 'DAUN', direction: 'vertical', row: 2, col: 5 },
      { clue: 'Kendaraan di laut', answer: 'KAPAL', direction: 'vertical', row: 0, col: 0 },
      { clue: 'Pasangan wanita', answer: 'ISTRI', direction: 'vertical', row: 3, col: 2 },
      { clue: 'Tidak dikenal/luar', answer: 'ASING', direction: 'vertical', row: 5, col: 6 },
      { clue: 'Keadaan cuaca dalam jangka panjang', answer: 'IKLIM', direction: 'vertical', row: 6, col: 0 },
      { clue: 'Benda persegi untuk identitas/permainan', answer: 'KARTU', direction: 'vertical', row: 5, col: 8 },
      { clue: 'Larva serangga', answer: 'ULAT', direction: 'vertical', row: 1, col: 9 },
    ],
    6: [
      //vertical
      { clue: 'Sifat/watak seseorang', answer: 'KARAKTER', direction: 'vertical', row: 0, col: 0 },
      { clue: 'Tidak ingat', answer: 'LUPA', direction: 'vertical', row: 0, col: 2 },
      { clue: 'Pembatas ruangan', answer: 'SEKAT', direction: 'vertical', row: 0, col: 5 },
      { clue: 'Singkatan dari screenshot/tangkapan layar', answer: 'SS', direction: 'vertical', row: 3, col: 3 },
      { clue: 'Pertunjukkan trik ajaib', answer: 'SULAP', direction: 'vertical', row: 5, col: 2 },
      { clue: 'Sedang bekerja/bergerak', answer: 'AKTIF', direction: 'vertical', row: 4, col: 6 },
      { clue: 'Menghubungkan dengan tali', answer: 'IKAT', direction: 'vertical', row: 4, col: 4 },
      { clue: 'Tempat minum-minuman keras', answer: 'BAR', direction: 'vertical', row: 0, col: 7 },

      //horizontal
      { clue: 'Tempat menyimpan makanan dingin', answer: 'KULKAS', direction: 'horizontal', row: 0, col: 0 },
      { clue: 'Bagian bawah suatu benda', answer: 'ALAS', direction: 'horizontal', row: 3, col: 0 },
      { clue: 'penyitaan oleh pihak berwenang', answer: 'SITA', direction: 'horizontal', row: 4, col: 3 },
      { clue: 'Tempat membawa barang', answer: 'TAS', direction: 'horizontal', row: 5, col: 0 },
      { clue: 'Perbaikan kesalahan', answer: 'RALAT', direction: 'horizontal', row: 7, col: 0 },
      { clue: 'Mamalia laut terbesar', answer: 'PAUS', direction: 'horizontal', row: 9, col: 2 },
      { clue: 'Bagian belakang hewan', answer: 'EKOR', direction: 'horizontal', row: 2, col: 4 },
    ],
  };

  showFinishModal = false;
  currentLevel = 1;


  blink(cell: Cell) {
    cell.isBlink = true;

    setTimeout(() => {
      cell.isBlink = false;
    }, 300);
  }

  currentCells: Cell[] = [];
  currentIndex = 0;
  currentQuestionIndex = 0;

  progress = 0;
  hintUsed = 0;
  totalLetters = 0;
  correctLetters = 0;

  keyboard = 'QWERTYUIOPASDFGHJKLZXCVBNM'.split('');

  constructor(private router: Router,
    private route: ActivatedRoute,
    private alertCtrl: AlertController) { }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {

      this.currentLevel = Number(params.get('id')) || 1;

      console.log('LEVEL UPDATE:', this.currentLevel);

      this.initQuestions();



      this.initGrid();
      this.autoSelectFirstCell();

      if (this.questions.length > 0) {
        this.setQuestion(0);
      }

      setTimeout(() => {
        const active = document.activeElement as HTMLElement;
        if (active) active.blur();
      }, 0);

      this.updateProgress();

    });
  }

  // ================= GRID =================
  initGrid() {
    const size = this.calculateGridSize();

    this.grid = [];

    for (let r = 0; r < size; r++) {
      this.grid[r] = [];
      for (let c = 0; c < size; c++) {
        this.grid[r][c] = {
          row: r,
          col: c,
          letter: '',
          userInput: '',
          isCorrect: false,
          isBlink: false,
          isHint: false
        };
      }
    }

    for (let q of this.questions) {
      for (let i = 0; i < q.answer.length; i++) {

        const r = q.direction === 'horizontal'
          ? q.row
          : q.row + i;

        const c = q.direction === 'horizontal'
          ? q.col + i
          : q.col;

        if (!this.grid[r] || !this.grid[r][c]) continue;

        this.grid[r][c].letter = q.answer[i];
      }
    }

    this.totalLetters = 0;

    this.grid.forEach(row => {
      row.forEach(cell => {
        if (cell.letter) this.totalLetters++;
      });
    });
  }

  // auto selection //
  autoSelectFirstCell() {
    const q = this.questions[0];

    this.selectedRow = q.row;
    this.selectedCol = q.col;
  }

  // ================= QUESTIONS =================
  initQuestions() {
    this.questions = this.levels[this.currentLevel] || [];
  }

  // ================= PILIH SOAL =================
  setQuestion(index: number) {
    const q = this.questions[index];

    this.currentQuestionIndex = index;
    this.activeDirection = q.direction;

    const cells: any[] = [];

    // 🔥 ambil semua cell sesuai arah
    for (let i = 0; i < q.answer.length; i++) {
      const r = q.direction === 'horizontal'
        ? q.row
        : q.row + i;

      const c = q.direction === 'horizontal'
        ? q.col + i
        : q.col;

      const cell = this.grid[r][c];

      if (cell) {
        cells.push(cell);
      }
    }

    // 🔥 simpan semua cell untuk soal ini
    this.currentCells = cells;

    // 🔥 cari index pertama yang kosong
    let firstEmpty = cells.findIndex(c => !c.userInput);

    this.currentIndex = firstEmpty !== -1 ? firstEmpty : 0;

    // 🔥 set cursor ke posisi itu
    const currentCell = this.currentCells[this.currentIndex];

    if (currentCell) {
      this.selectedRow = currentCell.row;
      this.selectedCol = currentCell.col;
    }
  }

  nextQuestion() {
    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex++;
      this.setQuestion(this.currentQuestionIndex);
    }
  }

  prevQuestion() {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--;
      this.setQuestion(this.currentQuestionIndex);
    }
  }

  // cari soal //
  findQuestion(cell: any) {
    return this.questions.find(q => {

      for (let i = 0; i < q.answer.length; i++) {

        const r = q.direction === 'horizontal'
          ? q.row
          : q.row + i;

        const c = q.direction === 'horizontal'
          ? q.col + i
          : q.col;

        if (r === cell.row && c === cell.col) {
          return true;
        }
      }

      return false;
    });
  }

  // ================= INPUT =================
  inputLetter(letter: string) {
    const cell = this.currentCells[this.currentIndex];

    if (!cell || cell.isHint) return;

    // isi huruf
    cell.userInput = letter;

    // 🔥 PINDAH KE KOTAK BERIKUTNYA
    let nextIndex = this.currentIndex + 1;

    while (nextIndex < this.currentCells.length) {
      if (!this.currentCells[nextIndex].isHint) break;
      nextIndex++;
    }

    if (nextIndex < this.currentCells.length) {
      this.currentIndex = nextIndex;

      const nextCell = this.currentCells[this.currentIndex];
      this.selectedRow = nextCell.row;
      this.selectedCol = nextCell.col;
    }

    this.updateProgress();
    this.checkAutoFinish();
  }

  //=================BACSKSPACE======================
  backspace() {
    let index = this.currentIndex;

    if (!this.currentCells[index].userInput && index > 0) {
      index--;
    }

    while (index >= 0) {
      const cell = this.currentCells[index];

      if (!cell.isHint) {
        cell.userInput = '';

        this.currentIndex = index;
        this.selectedRow = cell.row;
        this.selectedCol = cell.col;

        this.updateProgress(); // 🔥 turun

        return;
      }

      index--;
    }
  }

  // ================= CHECK =================
  checkAll() {
    this.grid.forEach(row => {
      row.forEach(cell => {

        if (!cell.letter) return;

        // 🔥 hanya cek kalau SUDAH DIISI
        if (cell.userInput && cell.userInput !== cell.letter) {

          cell.isBlink = true;

          setTimeout(() => {
            cell.isBlink = false;
          }, 500);

        }

      });
    });
  }

  // ================= HINT =================
  hint() {
    const cell = this.currentCells[this.currentIndex];

    if (!cell || cell.isHint) return;

    cell.userInput = cell.letter;
    cell.isHint = true;

    this.hintUsed++; // 🔥 penting

    this.updateProgress();
  }

  // ================== UPDATE PROGRESS ==================
  updateProgress() {
    let total = 0;
    let correct = 0;

    this.grid.forEach(row => {
      row.forEach(cell => {
        if (cell.letter) {
          total++;
          if (cell.userInput === cell.letter) {
            correct++;
          }
        }
      });
    });

    this.progress = total > 0
      ? Math.floor((correct / total) * 100)
      : 0;

    // 🔥 AUTO FINISH
    if (this.progress === 100) {
      this.finish();
    }
  }

  selectCell(cell: any) {
    if (!cell.letter) return;

    const matched = this.questions.filter(q => {
      for (let i = 0; i < q.answer.length; i++) {
        const r = q.direction === 'horizontal' ? q.row : q.row + i;
        const c = q.direction === 'horizontal' ? q.col + i : q.col;

        if (r === cell.row && c === cell.col) return true;
      }
      return false;
    });

    if (matched.length === 0) return;

    let q = matched[0];

    // 🔥 INI INTI FITUR KAMU
    if (
      this.lastClickedCell &&
      this.lastClickedCell.row === cell.row &&
      this.lastClickedCell.col === cell.col &&
      matched.length > 1
    ) {
      // toggle arah
      if (this.activeDirection === 'horizontal') {
        q = matched.find(x => x.direction === 'vertical')!;
      } else {
        q = matched.find(x => x.direction === 'horizontal')!;
      }
    }

    this.activeDirection = q.direction;

    this.currentQuestionIndex = this.questions.indexOf(q);
    this.setQuestion(this.currentQuestionIndex);

    this.currentIndex = this.currentCells.findIndex(
      c => c.row === cell.row && c.col === cell.col
    );

    this.selectedRow = cell.row;
    this.selectedCol = cell.col;

    // simpan klik terakhir
    this.lastClickedCell = cell;
  }

  // ================= FINISH =================
  async finish() {

    // 🔥 HITUNG SCORE
    let score = 100;

    if (this.hintUsed > 0) {
      score = Math.max(0, 100 - (this.hintUsed * 10));
    }

    this.saveLevelProgress(score);

    // 🔥 AMBIL DATA
    const levels = JSON.parse(localStorage.getItem('levels') || '[]');

    const index = levels.findIndex((l: any) => l.level === this.currentLevel);

    const data = {
      level: this.currentLevel,
      completion: score,
      hintUsed: this.hintUsed,
      isFinished: true
    };

    if (index !== -1) {
      levels[index] = data;
    } else {
      levels.push(data);
    }

    localStorage.setItem('levels', JSON.stringify(levels));

    // 🔥 OPTIONAL ALERT
    const alert = await this.alertCtrl.create({
      header: 'Berhasil!',
      message: `Score: ${score}%`,
      buttons: [
        {
          text: 'Kembali',
          handler: () => {
            this.router.navigate(['/level']);
          }
        },
        {
          text: 'Next',
          handler: () => {
            const active = document.activeElement as HTMLElement;
            if (active) active.blur();

            this.router.navigate(['/level']);
          }
        }
      ]
    });

    await alert.present();
  }

  saveLevelProgress(score: number) {
    let levels = JSON.parse(localStorage.getItem('levels') || '[]');

    const index = levels.findIndex((l: any) => l.level === this.currentLevel);

    if (index !== -1) {

      // update hanya jika score baru lebih tinggi
      if (score > (levels[index].completion || 0)) {
        levels[index].completion = score;
      }

      levels[index].isFinished = true;
      levels[index].hintUsed = this.hintUsed;

    } else {

      levels.push({
        level: this.currentLevel,
        completion: score, // 🔥 FIX DI SINI
        hintUsed: this.hintUsed,
        isFinished: true
      });

    }

    localStorage.setItem('levels', JSON.stringify(levels));

    console.log('LEVEL SAVED:', levels);
  }

  goToLevel(event?: any) {
    event?.target?.blur(); // 🔥 paling akurat (button yang diklik)

    setTimeout(() => {
      this.router.navigate(['/level']);
    }, 50);
  }

  nextLevel() {
    const next = this.currentLevel + 1;
    this.router.navigate(['/game', next]);
  }

  getScore(level: number) {
    const levels = JSON.parse(localStorage.getItem('levels') || '[]');
    const data = levels.find((l: any) => l.level === level);

    return data ? data.score : 0;
  }

  checkAutoFinish() {
    let allCorrect = true;

    this.grid.forEach(row => {
      row.forEach(cell => {

        if (cell.letter !== '') {

          if (cell.userInput === '' || cell.userInput !== cell.letter) {
            allCorrect = false;
          }

        }

      });
    });

    if (allCorrect && !this.showFinishModal) {
      this.showFinishModal = true; // 🔥 panggil popup otomatis
    }
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.scaleGrid();
    }, 100);
  }

  scaleGrid() {
    const grid = document.querySelector('.grid') as HTMLElement;
    const bottom = document.querySelector('.bottom') as HTMLElement;

    if (!grid || !bottom) return;

    const screenHeight = window.innerHeight;
    const bottomHeight = bottom.offsetHeight;

    const available = screenHeight - bottomHeight - 80; // header

    const gridHeight = grid.offsetHeight;

    if (gridHeight > available) {
      const scale = Math.min(available / gridHeight, 1.15);
      grid.style.transform = `scale(${scale})`;
    }
  }
}
