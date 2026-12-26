import { motion } from 'framer-motion'
import type { Coupon, GiftText } from '../config'

export default function Coupons({ coupons, text }: { coupons: Coupon[]; text: GiftText }) {
  return (
    <div className="coupons">
      <h2>{text.couponHeading}</h2>
      {coupons.map((c, i) => (
        <motion.div className="coupon" key={i} initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', delay: i * 0.15 }}>
          <h3>{c.title}</h3>
          <p>{c.detail}</p>
          <motion.span className="stamp" initial={{ scale: 2.4, opacity: 0, rotate: -14 }} animate={{ scale: 1, opacity: 1, rotate: -14 }}
            transition={{ delay: 0.7 + i * 0.15, duration: 0.25 }}>{text.couponStamp}</motion.span>
        </motion.div>
      ))}
    </div>
  )
}
