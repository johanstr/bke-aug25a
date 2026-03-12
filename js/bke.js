/**
 * Web Game - BKE
 * 
 * Versie:  1.0
 * Auteur:  SMN
 */

// GLOBALE VARIABELEN
let element_turn_number;
let element_turn_image;
let element_score_player1;
let element_score_player2;
let element_round_time;
let element_rounds_played;
let element_game_button;

let element_cells;      // Array met alle cellen

// CONSTANTEN
const _PLAYER1 = 1;
const _PLAYER2 = 2;
const _EMPTY_CELL = 0;

const _IMAGES = [
    'img/empty.jpg',
    'img/cross200x200.png',
    'img/circle200x200.png'
];

const _CELL1 = 0;
const _CELL2 = 1;
const _CELL3 = 2;
const _CELL4 = 3;
const _CELL5 = 4;
const _CELL6 = 5;
const _CELL7 = 6;
const _CELL8 = 7;
const _CELL9 = 8;

// HELPER VARIABELEN
let current_player = 0;
let score_player1 = 0;
let score_player2 = 0;
let current_round = 0;
let elapsed_time_in_seconds = 0;
let timer_id;

/**
 * Initialization of the game
 */
window.onload = function() {
    // Alle benodigde elementen halen we nu binnen
    element_turn_number = this.document.querySelector('.turn-player');
    element_turn_image = this.document.querySelector('#img-turn-player');
    element_game_button = this.document.querySelector('#game-button');
    element_rounds_played = this.document.querySelector('.info-round p:last-child');
    element_score_player1 = this.document.querySelector('#score-player-one');
    element_score_player2 = this.document.querySelector('#score-player-two');
    element_round_time = this.document.querySelector('.round-timer');

    element_game_button.addEventListener('click', buttonClick );
};

function buttonClick(event) 
{
    // TODO: Coderen moet nog
    console.log('Jippie.... er is geklikt op de button');
}