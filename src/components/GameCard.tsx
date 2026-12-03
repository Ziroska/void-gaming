import {motion} from 'motion/react';
import type {Game} from '../data';
import s from './GameCard.module.css';
export function GameCard({game,onOpen}:{game:Game;onOpen:(g:Game)=>void}){return <motion.article layout initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0}} className={s.card}><button className={s.button} onClick={()=>onOpen(game)}><img src={game.image} alt="" loading="lazy"/><div className={s.info}><small>{game.tag} / {game.genre}</small><h3>{game.title}</h3><span>Explore game ↗</span></div></button></motion.article>}
