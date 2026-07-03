import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Loader from "@/components/Loader";
import MainLayout from "@/layouts/MainLayout";
import Home from "@/pages/Home";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <Loader onComplete={() => setLoading(false)} />
      <AnimatePresence>
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <MainLayout>
              <Home />
            </MainLayout>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
