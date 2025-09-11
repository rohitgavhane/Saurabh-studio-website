import React, { useState, useRef, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ArrowLeft, Eye, Heart } from "lucide-react";

// Cloudinary settings
const CLOUDINARY_CLOUD_NAME = "dv0ah9rip";
const CLOUDINARY_GALLERY_TRANSFORM = "w_600,f_auto,q_auto";
const CLOUDINARY_LQIP_TRANSFORM = "w_50,e_blur:200,q_30,f_auto";
const CLOUDINARY_MODAL_TRANSFORM = "w_1920,f_auto,q_auto";

// ... weddingData remains the same
const weddingData = {
    "Gaurav-Roshani": {
        title: "Gaurav 💖 Roshani",
        photos: [ "SaurabhStudio/Gaurav X Roshani/hnwvxyef0haoe0ssgs7a", "SaurabhStudio/p-wend-u/fyz2dshutttmvbo9scej", "SaurabhStudio/Gaurav X Roshani/tl2o2b2g0ha9clp3jtyf", "SaurabhStudio/Gaurav X Roshani/fprf7gllptqmpgc31uaa", "SaurabhStudio/Gaurav X Roshani/rjqi8ltnmvr9y4jb0iqn", "SaurabhStudio/Gaurav X Roshani/clikjrdmwy2xywy8vyyz", "SaurabhStudio/Gaurav X Roshani/mnglzf3xsyttxe399lnx", "SaurabhStudio/Gaurav X Roshani/czdfnvdkhqqhuqxvt9i1", "SaurabhStudio/Gaurav X Roshani/ok0532yxdz0newr1woji", "SaurabhStudio/Gaurav X Roshani/ctmnkjznur2lnuoxyyq5", "SaurabhStudio/Gaurav X Roshani/qvv3d8wmg3zpmol5s2cj", "SaurabhStudio/Gaurav X Roshani/lw6yzi1wgddrmmmvymdz", "SaurabhStudio/Gaurav X Roshani/quuxx7tpklxp0wwbwioc", "SaurabhStudio/Gaurav X Roshani/zeifd9wym6bfdumqcn24" ]
    },
    "rahul-nikita": {
        title: "Rahul 💖 Nikita",
        photos: [ "SaurabhStudio/Rahul X Nikita/lazk7fqhvgj0cr8jc62u", "SaurabhStudio/Rahul X Nikita/e7mrna9ohduvtxb10tku", "SaurabhStudio/Rahul X Nikita/ewnahg5gtky2ygsfm50l", "SaurabhStudio/Rahul X Nikita/l6niy00nkhhpghpksqww", "SaurabhStudio/Rahul X Nikita/phshcpb4w4ic6pv40wup", "SaurabhStudio/Rahul X Nikita/ujb8gcwzrywntccjuayr", "SaurabhStudio/Rahul X Nikita/afbgup1pepurbkkzro", "SaurabhStudio/Rahul X Nikita/obtwxmmzaoll2tvnuydb", "SaurabhStudio/Rahul X Nikita/qoyriickyxcscqvamw4b", "SaurabhStudio/Rahul X Nikita/oqrvu66szyewyrkzr79i", "SaurabhStudio/Rahul X Nikita/s2d5ce0zdmtiue0k2lc0", "SaurabhStudio/Rahul X Nikita/jobaeeeddowux7xo8fxf", "SaurabhStudio/Rahul X Nikita/pkf8krmvlun6hnrzwlzq", "SaurabhStudio/Rahul X Nikita/vhd4ocyuzn3hxgcpxr8o" ]
    },
    "kunal-rutuja": {
        title: "Kunal 💖 Rutuja",
        photos: [ "SaurabhStudio/Kunal X Rutuja/bclkvqgfadr5llvhxhuj", "SaurabhStudio/Kunal X Rutuja/vu9hl4hksdrxejsmc6vf", "SaurabhStudio/Kunal X Rutuja/rswin1g8m1n2jddqqfg4", "SaurabhStudio/Kunal X Rutuja/i5cwnemmq1of2wsuyjf0", "SaurabhStudio/Kunal X Rutuja/r0qpkbjrmowqugc12pvv", "SaurabhStudio/Kunal X Rutuja/wtka1i652mt5wkzu5oqq", "SaurabhStudio/Kunal X Rutuja/iupfziuwb1rxvyymmvok", "SaurabhStudio/Kunal X Rutuja/eeoieqyc1wf3xw1ywcev", "SaurabhStudio/Kunal X Rutuja/pk8ty7ozzsq37orln05m", "SaurabhStudio/Kunal X Rutuja/lza7nnfmfu7u6uqet5fr", "SaurabhStudio/Kunal X Rutuja/qqyptrz2kqxjqxflg3vf", "SaurabhStudio/Kunal X Rutuja/krcwxwb3fn8qpmln5f5e" ]
    },
    "sumit-mansi": {
        title: "Sumit 💖 Mansi",
        photos: [ "SaurabhStudio/Sumit X Mans/evcol5l3fwwc7fin8zry", "SaurabhStudio/Sumit X Mans/ep15op98plnyow5mrce1", "SaurabhStudio/Sumit X Mans/bkqqvgzh1vkallli3geo", "SaurabhStudio/Sumit X Mans/r6xcokkqy9n866krdv9p", "SaurabhStudio/Sumit X Mans/kpophmmxsjpojdj7vlw3", "SaurabhStudio/Sumit X Mans/kdrksfplflnougut3icp", "SaurabhStudio/Sumit X Mans/uaesftpttem6oavsunld", "SaurabhStudio/Sumit X Mans/e3npx6c7qvitpxsl4dt6", "SaurabhStudio/Sumit X Mans/fy2juejtlp5nho0xzh3x", "SaurabhStudio/Sumit X Mans/wgrz5bemkaghcb0cipnu" ]
    },
    "prathamesh-samiksha": {
        title: "Prathamesh 💖 Samiksha",
        photos: [ "SaurabhStudio/Prathamesh X Samiksha/ueosbrzwnfanjefnij7y", "SaurabhStudio/Prathamesh X Samiksha/xiagdxxpps8wggx33dyg", "SaurabhStudio/Prathamesh X Samiksha/hdj3gtrhknrjh1zp8pkb", "SaurabhStudio/Prathamesh X Samiksha/vbk1zyob4b9tjhqemlio", "SaurabhStudio/Prathamesh X Samiksha/n4idhus2lcevyb284qkg", "SaurabhStudio/Prathamesh X Samiksha/gkb9fdhfjbofysqvd0un", "SaurabhStudio/Prathamesh X Samiksha/nspqykcnoantw7rhy6ek", "SaurabhStudio/Prathamesh X Samiksha/qd3fsgema3y8vl7rjgwy", "SaurabhStudio/Prathamesh X Samiksha/yenasuogjeuueuubdiuy", "SaurabhStudio/Prathamesh X Samiksha/k0kewkx1y8ooffvrjsdl", "SaurabhStudio/Prathamesh X Samiksha/msmjyblmcxqduwpq1slj", "SaurabhStudio/Prathamesh X Samiksha/qt20ehvf52owkqvsgozl", "SaurabhStudio/Prathamesh X Samiksha/t9iodmpya5nwcom3x9ri", "SaurabhStudio/Prathamesh X Samiksha/pjshxjfttn6rdgx0flyd", "SaurabhStudio/Prathamesh X Samiksha/lxwkfp7hqtipkj2jycmw", "SaurabhStudio/Prathamesh X Samiksha/aw0nddqkwqlplldrvcdh", "SaurabhStudio/Prathamesh X Samiksha/iezokzqt5uqe3cqr361l", "SaurabhStudio/Prathamesh X Samiksha/rnolxcbhwecovccbk4li", "SaurabhStudio/Prathamesh X Samiksha/gk27xhux8add3wzvyvxw", "SaurabhStudio/Prathamesh X Samiksha/owfw1h8yrgmjvgbyktpu" ]
    },
    "Kalpesh-Kalyani": {
        title: "Kalpesh 💖 Kalyani",
        photos: [ "SaurabhStudio/Kalpesh X Kalyani/rvhesbk3msczovhv36w6", "SaurabhStudio/Kalpesh X Kalyani/scvnivdv5p3ghqgnke32", "SaurabhStudio/Kalpesh X Kalyani/qs78tliaaa8ojgnhcrl8", "SaurabhStudio/Kalpesh X Kalyani/t3xls4guesclaiecsboi", "SaurabhStudio/Kalpesh X Kalyani/nlatwculu9rjno25gyyf", "SaurabhStudio/Kalpesh X Kalyani/aieqeqwxsllblop9a8af", "SaurabhStudio/Kalpesh X Kalyani/pswchevxugu5mv2p923p", "SaurabhStudio/Kalpesh X Kalyani/hugj9fu3frm5xijlpsuc", "SaurabhStudio/Kalpesh X Kalyani/vvxfz0sll3eyufrme4vb", "SaurabhStudio/Kalpesh X Kalyani/tdzs3bhyvplmiktfflxr", "SaurabhStudio/Kalpesh X Kalyani/j5mssgmeosz2tzfjduzv", "SaurabhStudio/Kalpesh X Kalyani/npvujbh1ky025fnucogx", "SaurabhStudio/Kalpesh X Kalyani/bspgpwguhfetiusmmowo", "SaurabhStudio/Kalpesh X Kalyani/rtzbuyuoiagyg0qzk90m", "SaurabhStudio/Kalpesh X Kalyani/inv4lburf85lcvqzrh25", "SaurabhStudio/Kalpesh X Kalyani/v4ds9tmlojtfkdajkhh4", "SaurabhStudio/Kalpesh X Kalyani/j4ytzhqprpo4d8bkcqnh", "SaurabhStudio/Kalpesh X Kalyani/oen5rqsvupqwvxan9v16", "SaurabhStudio/Kalpesh X Kalyani/mgih6djasq58ykc54gnz", "SaurabhStudio/Kalpesh X Kalyani/obgaoihsekgazvytyc5j", "SaurabhStudio/Kalpesh X Kalyani/qjazciddwdzy4swoztse", "SaurabhStudio/Kalpesh X Kalyani/uhdck7wn5dl4akpyynp2",  "SaurabhStudio/Kalpesh X Kalyani/fgfj9bmamwu9y38cltos", "SaurabhStudio/Kalpesh X Kalyani/m9pihndxz6rrcosoabhm", "SaurabhStudio/Kalpesh X Kalyani/tvtgbtxxjxdpxpd1cer1", "SaurabhStudio/Kalpesh X Kalyani/upojxj10jk8whgkensnl", "SaurabhStudio/Kalpesh X Kalyani/jplkdancaaflvow7njxh", "SaurabhStudio/Kalpesh X Kalyani/liz5unc0bjrmgebnd0np", "SaurabhStudio/Kalpesh X Kalyani/og1buxxn6kcrc4qyknk2" ]
    },
    "rohan-mrunmayee": {
        title: "Rohan 💖 Mrunmayee",
        photos: [ "SaurabhStudio/Rohan X Mrunmayee/eomfnx7vdtaxlms1mta3", "SaurabhStudio/Rohan X Mrunmayee/snjjqeah0fstynkoquu9", "SaurabhStudio/Rohan X Mrunmayee/nsznbpv3khnyrwu1iq9s", "SaurabhStudio/Rohan X Mrunmayee/e72ucsz722gcvmavpmd2", "SaurabhStudio/Rohan X Mrunmayee/wmyjjdkzlmrqii1kycwr", "SaurabhStudio/Rohan X Mrunmayee/j90svubbmfstxpmvvfrn", "SaurabhStudio/Rohan X Mrunmayee/odpsfrmzexfip9pkagk4", "SaurabhStudio/Rohan X Mrunmayee/owkks04fhuozq9gcku9n", "SaurabhStudio/Rohan X Mrunmayee/egd2vjjoqrk8cq8tradm", "SaurabhStudio/Rohan X Mrunmayee/vjsbdpwkelijutderh77", "SaurabhStudio/Rohan X Mrunmayee/ey5cktozw8dqdvj5fc6s", "SaurabhStudio/Rohan X Mrunmayee/atvwjpnr8bmlytvw5ejz", "SaurabhStudio/Rohan X Mrunmayee/bsv2lx0hxoltaf1s1cuc", "SaurabhStudio/Rohan X Mrunmayee/ub1g6yt5dlpq3bzsgmza", "SaurabhStudio/Rohan X Mrunmayee/huggg3c1gblbnwrgunlk", "SaurabhStudio/Rohan X Mrunmayee/hbkw5h5z8vapnjyqvzj0", "SaurabhStudio/Rohan X Mrunmayee/biv1vaxuh5locjycvt0q", "SaurabhStudio/Rohan X Mrunmayee/fhgtqzalpum2mulcctcr", "SaurabhStudio/Rohan X Mrunmayee/nwvkfsbwe4xivup9xcnf", "SaurabhStudio/Rohan X Mrunmayee/gbmu79svysjajkz9wfai", "SaurabhStudio/Rohan X Mrunmayee/k6yzhqzrbibpizipvowv", "SaurabhStudio/Rohan X Mrunmayee/gsfautpvf76ov6mc7up2", "SaurabhStudio/Rohan X Mrunmayee/rya3nvf4kbgmh5j9tbhs" ]
    },
};

function WeddingPhotoCard({ publicId, index, onClick, title }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "100px" });
  
  const baseUrl = `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload`;
  const lqipUrl = `${baseUrl}/${CLOUDINARY_LQIP_TRANSFORM}/${publicId}`;
  const fullUrl = `${baseUrl}/${CLOUDINARY_GALLERY_TRANSFORM}/${publicId}`;

  useEffect(() => {
    if (isInView) {
      const img = new Image();
      img.src = fullUrl;
      img.onload = () => {
        setImageLoaded(true);
      };
    }
  }, [fullUrl, isInView]);

  return (
    <motion.div
      ref={cardRef}
      className="break-inside-avoid overflow-hidden rounded-lg shadow-lg cursor-pointer relative group"
      style={{
        backgroundImage: `url(${lqipUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.05,
        type: "spring",
        stiffness: 100,
        damping: 20
      }}
      whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={() => onClick(publicId, index)}
    >
      <motion.img
        src={fullUrl}
        alt={`${title} - Photo ${index + 1}`}
        className="w-full h-auto object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
        onLoad={() => setImageLoaded(true)}
        initial={{ opacity: 0 }}
        animate={{ opacity: imageLoaded ? 1 : 0 }}
        transition={{ duration: 0.8 }}
      />
      <AnimatePresence>
        {isHovered && (
          <motion.div
            // **FIXED:** Added pointer-events-none to allow clicks to pass through
            className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end justify-center p-6 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
             <motion.div
              className="flex items-center justify-center gap-2 text-white"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <Eye className="w-4 h-4" />
              <span className="text-sm font-medium">View</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function WeddingDetailPage() {
  const { weddingId } = useParams();
  const navigate = useNavigate();
  const weddingInfo = weddingData[weddingId];
  
  const [modalOpen, setModalOpen] = useState(false);
  const [activeImage, setActiveImage] = useState("");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-50px" });

  const buildImageUrl = (publicId, transformations) => `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${transformations}/${publicId}`;

  const openModal = (publicId, index) => {
    setActiveImage(buildImageUrl(publicId, CLOUDINARY_MODAL_TRANSFORM));
    setCurrentImageIndex(index);
    setModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setModalOpen(false);
    setTimeout(() => setActiveImage(""), 300); 
    document.body.style.overflow = 'unset';
  };

  const navigateImage = (direction) => {
    if (!weddingInfo) return;
    const newIndex = direction === 'next' 
      ? (currentImageIndex + 1) % weddingInfo.photos.length
      : (currentImageIndex - 1 + weddingInfo.photos.length) % weddingInfo.photos.length;
    
    const newPublicId = weddingInfo.photos[newIndex];
    setActiveImage(buildImageUrl(newPublicId, CLOUDINARY_MODAL_TRANSFORM));
    setCurrentImageIndex(newIndex);
  };

  useEffect(() => {
    const handleKeyPress = (e) => {
        if (!modalOpen) return;
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft') navigateImage('prev');
        if (e.key === 'ArrowRight') navigateImage('next');
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [modalOpen, currentImageIndex]);

  useEffect(() => {
    if (modalOpen && weddingInfo.photos.length > 1) {
        const nextIndex = (currentImageIndex + 1) % weddingInfo.photos.length;
        const nextImg = new Image();
        nextImg.src = buildImageUrl(weddingInfo.photos[nextIndex], CLOUDINARY_MODAL_TRANSFORM);
        
        const prevIndex = (currentImageIndex - 1 + weddingInfo.photos.length) % weddingInfo.photos.length;
        const prevImg = new Image();
        prevImg.src = buildImageUrl(weddingInfo.photos[prevIndex], CLOUDINARY_MODAL_TRANSFORM);
    }
  }, [modalOpen, currentImageIndex, weddingInfo]);


  if (!weddingInfo) {
    // ... no changes to 'not found' component
  }

  return (
    <section 
      // **FIXED:** Removed the top margin (mt-16)
      className="px-4 sm:px-6 md:px-10 py-20 text-black max-w-screen-xxl mx-auto min-h-screen"
      style={{ backgroundColor: '#F0E9E0' }}
    >
      <div ref={headerRef} className="text-center mb-16">
        <motion.h2 
          className="text-4xl sm:text-5xl md:text-6xl font-semibold mb-6"
          style={{ color: '#B68D40' }}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, type: "spring" }}
        >
          {weddingInfo.title}
        </motion.h2>
        <motion.p
          className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          style={{ color: '#5A4E3C' }}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
        >
          A timeless collection of cherished moments, capturing the love and joy from their unforgettable day.
        </motion.p>
      </div>

      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
        {weddingInfo.photos.map((publicId, index) => (
          <WeddingPhotoCard
            key={publicId}
            publicId={publicId}
            index={index}
            onClick={openModal}
            title={weddingInfo.title}
          />
        ))}
      </div>

      <div className="mt-20 flex justify-center">
        <motion.button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 px-8 py-3 rounded-lg text-lg font-medium shadow-md"
          style={{ backgroundColor: '#B68D40', color: 'white' }}
          whileHover={{ scale: 1.05, boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Gallery
        </motion.button>
      </div>

      <AnimatePresence>
        {modalOpen && (
           <motion.div 
            className="fixed inset-0 bg-black/95 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
             <motion.div 
              className="relative max-w-full max-h-full flex items-center justify-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3, type: "spring" }}
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img
                key={activeImage}
                src={activeImage}
                alt="Full Screen Wedding Photo"
                className="max-w-[90vw] max-h-[90vh] object-contain rounded-lg shadow-2xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              {weddingInfo.photos.length > 1 && (
                <>
                  <motion.button
                    onClick={(e) => { e.stopPropagation(); navigateImage("prev"); }}
                    className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-full text-white bg-black/20 hover:bg-black/40 transition-colors group"
                    whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
                  >
                    <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 group-hover:-translate-x-0.5 transition-transform" />
                  </motion.button>
                  <motion.button
                    onClick={(e) => { e.stopPropagation(); navigateImage("next"); }}
                    className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-full text-white bg-black/20 hover:bg-black/40 transition-colors group"
                    whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
                  >
                    <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-0.5 transition-transform" />
                  </motion.button>
                </>
              )}
            </motion.div>
            <motion.button
              onClick={closeModal}
              className="absolute top-6 right-6 p-3 sm:p-4 rounded-full"
              style={{ backgroundColor: "rgba(182, 141, 64, 0.9)", color: "white" }}
              whileHover={{ scale: 1.1, backgroundColor: "rgba(212, 180, 131, 1)" }}
              whileTap={{ scale: 0.95 }}
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.button>
            <motion.div
              className="absolute bottom-6 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full text-white text-sm sm:text-base font-medium backdrop-blur-sm border border-white/20"
              style={{ backgroundColor: "rgba(182, 141, 64, 0.9)" }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              {currentImageIndex + 1} of {weddingInfo.photos.length}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default WeddingDetailPage;