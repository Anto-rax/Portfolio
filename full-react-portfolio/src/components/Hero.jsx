import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center text-center">
      <motion.div initial={{opacity:0,y:40}} animate={{opacity:1,y:0}}>
        <h1 className="text-5xl font-bold">Thiyagu Antony A</h1>
        <p className="text-xl text-sky-400 mt-3">.NET Full Stack Developer | Technical Lead</p>
      </motion.div>
    </section>
  );
}