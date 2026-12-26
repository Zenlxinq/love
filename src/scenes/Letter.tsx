import { motion } from 'framer-motion'
import Overlay from './Overlay'
import type { GiftText } from '../config'

export default function Letter({ letter, text, close }: { letter: string; text: GiftText; close: () => void }) {
  return (
    <Overlay label={text.letterLabel} closeText={text.close} close={close}>
      <div className="letter-wrap">
        <motion.div className="flap" initial={{ scaleY: 1 }} animate={{ scaleY: -1 }} transition={{ duration: 0.45, delay: 0.2 }} />
        <div className="slot">
          <motion.article className="letter" tabIndex={0} initial={{ y: '100%' }} animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.65, ease: 'easeOut' }}>
            <p><b>{text.letterGreeting}</b></p>
            <p className="body">{letter}</p>
            <p className="sign">{text.letterSign}</p>
          </motion.article>
        </div>
        <div className="pocket" />
      </div>
    </Overlay>
  )
}
