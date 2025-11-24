import Phaser from 'phaser';
import Config from '../config';
import Options from '../options';
//import Class
import Time from '../base_classes/Time';
import Audio from '../base_classes/Audio';
import Sprite from '../base_classes/Sprite';
import Container from '../base_classes/Container';
import Credit from '../base_classes/Credit';
import Coin from '../base_classes/Coin';
import Line from '../base_classes/Line';
import Maxbet from '../base_classes/Maxbet';
import BaseSpin from '../base_classes/BaseSpin';
import AutoSpin from '../base_classes/AutoSpin';

export default class GameScene extends Phaser.Scene {
    constructor() {
        super({key:'Game'});
    }

    create() {
        //Class Audio
        this.audioObject = new Audio(this);
        // bitmap text
        Options.hsv = Phaser.Display.Color.HSVColorWheel();
        //add bg image
        const bg = new Sprite(this, Config.width / 2, Config.height / 2, 'background', 'bg.jpg');
        //container
        this.container = new Container(this, Config.width - 940, Config.height - 90);
        this.container2 = new Container(this, Config.width - 790, Config.height - 90);
        this.container3 = new Container(this, Config.width - 640, Config.height - 90);
        this.container4 = new Container(this, Config.width - 490, Config.height - 90);
        this.container5 = new Container(this, Config.width - 340, Config.height - 90);
        //add image machine
        const machine = new Sprite(this, Config.width / 2, Config.height / 2, 'background', 'machine.png');
        this.valueMoney = localStorage.getItem('money') ? localStorage.getItem('money') :
            Options.money;
        this.txtMoney = this.add.text(Config.width - 1050, Config.height - 695, this.valueMoney + ' TND', {
            fontSize : '30px',
            color : '#fff',
            fontFamily : 'PT Serif'
        });
        this.setTextX(this.valueMoney);
        //Class Clock
        this.times = new Time(this);
        //Class Credit
        this.credits = new Credit(this);
        //Add sound image - always enabled
        this.audioMusicName = 'btn_music.png';
        this.audioSoundName = 'btn_sound.png';
        this.btnMusic = new Sprite(this, Config.width - 310, Config.height - 675, 'sound', this.audioMusicName).setScale(0.6);
        this.btnSound = new Sprite(this, Config.width - 390, Config.height - 675, 'sound', this.audioSoundName).setScale(0.6);
        //play audio default - always on
        this.audioObject.musicDefault.play();
        //Class Coin
        this.coin = new Coin(this);
        //Class Line
        this.btnLine = new Line(this);
        //Class Maxbet
        this.maxBet = new Maxbet(this);
        //Class AutoSpin
        this.autoSpin = new AutoSpin(this);
        //Class BaseSpin
        this.baseSpin = new BaseSpin(this);
    }

    audioPlayButton() {
        // Always play button sound
        this.audioObject.audioButton.play();
    }

    setTextX(value) {
        // Adjusted X positions to account for "TND" being wider than "$"
        if(value >= 100000000) this.txtMoney.x = 200;
        else if(value >= 10000000) this.txtMoney.x = 203;
        else if(value >= 1000000) this.txtMoney.x = 213;
        else if(value >= 100000) this.txtMoney.x = 223;
        else if(value >= 10000) this.txtMoney.x = 223;
        else if(value >= 1000) this.txtMoney.x = 233;
        else if(value >= 100) this.txtMoney.x = 243;
        else if(value >= 10) this.txtMoney.x = 253;
        else this.txtMoney.x = 263;
    }

    textCallback(data) {
        data.tint.topLeft = Options.hsv[Math.floor(Options.i)].color;
        data.tint.topRight = Options.hsv[359 - Math.floor(Options.i)].color;
        data.tint.bottomLeft = Options.hsv[359 - Math.floor(Options.i)].color;
        data.tint.bottomRight = Options.hsv[Math.floor(Options.i)].color;
    
        Options.i += 0.05;
    
        if (Options.i >= Options.hsv.length)
        {
            Options.i = 0;
        }
    
        return data;
    }    
}