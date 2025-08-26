  import React, { useEffect, useState } from "react";
  import { useParams } from "react-router-dom";
  import { X, ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";

  // Cloudinary settings
  const CLOUDINARY_CLOUD_NAME = "dv0ah9rip";
  const CLOUDINARY_TRANSFORMATIONS = "f_auto,q_auto";

  // Wedding data
  const weddingData = {
    "Gaurav-Roshani": {
      title: "Gaurav 💖 Roshani",
      photos: [
        "SaurabhStudio/Gaurav X Roshani/hnwvxyef0haoe0ssgs7a",
        "SaurabhStudio/p-wend-u/fyz2dshutttmvbo9scej",
        "SaurabhStudio/Gaurav X Roshani/tl2o2b2g0ha9clp3jtyf",
        "SaurabhStudio/Gaurav X Roshani/fprf7gllptqmpgc31uaa",
        "SaurabhStudio/Gaurav X Roshani/rjqi8ltnmvr9y4jb0iqn",
        "SaurabhStudio/Gaurav X Roshani/clikjrdmwy2xywy8vyyz",
        "SaurabhStudio/Gaurav X Roshani/mnglzf3xsyttxe399lnx",
        "SaurabhStudio/Gaurav X Roshani/czdfnvdkhqqhuqxvt9i1",
        "SaurabhStudio/Gaurav X Roshani/ok0532yxdz0newr1woji",
        "SaurabhStudio/Gaurav X Roshani/ctmnkjznur2lnuoxyyq5",
        "SaurabhStudio/Gaurav X Roshani/qvv3d8wmg3zpmol5s2cj",
        "SaurabhStudio/Gaurav X Roshani/lw6yzi1wgddrmmmvymdz",
        "SaurabhStudio/Gaurav X Roshani/quuxx7tpklxp0wwbwioc",
        "SaurabhStudio/Gaurav X Roshani/zeifd9wym6bfdumqcn24"
      ]
    },
    "rahul-nikita": {
      title: "Rahul 💖 Nikita",
      photos: [
        "SaurabhStudio/Rahul X Nikita/lazk7fqhvgj0cr8jc62u",
        "SaurabhStudio/Rahul X Nikita/e7mrna9ohduvtxb10tku",
        "SaurabhStudio/Rahul X Nikita/ewnahg5gtky2ygsfm50l",
        "SaurabhStudio/Rahul X Nikita/l6niy00nkhhpghpksqww",
        "SaurabhStudio/Rahul X Nikita/phshcpb4w4ic6pv40wup",
        "SaurabhStudio/Rahul X Nikita/ujb8gcwzrywntccjuayr",
        "SaurabhStudio/Rahul X Nikita/afbgchup1pepurbkkzro",
        "SaurabhStudio/Rahul X Nikita/obtwxmmzaoll2tvnuydb",
        "SaurabhStudio/Rahul X Nikita/qoyriickyxcscqvamw4b",
        "SaurabhStudio/Rahul X Nikita/oqrvu66szyewyrkzr79i",
        "SaurabhStudio/Rahul X Nikita/s2d5ce0zdmtiue0k2lc0",
        "SaurabhStudio/Rahul X Nikita/jobaeeeddowux7xo8fxf",
        "SaurabhStudio/Rahul X Nikita/pkf8krmvlun6hnrzwlzq",
        "SaurabhStudio/Rahul X Nikita/vhd4ocyuzn3hxgcpxr8o"
      ]
    },
    "kunal-rutuja": {
      title: "Kunal 💖 Rutuja",
      photos: [
        "SaurabhStudio/Kunal X Rutuja/bclkvqgfadr5llvhxhuj",
        "SaurabhStudio/Kunal X Rutuja/vu9hl4hksdrxejsmc6vf",
        "SaurabhStudio/Kunal X Rutuja/rswin1g8m1n2jddqqfg4",
        "SaurabhStudio/Kunal X Rutuja/i5cwnemmq1of2wsuyjf0",
        "SaurabhStudio/Kunal X Rutuja/r0qpkbjrmowqugc12pvv",
        "SaurabhStudio/Kunal X Rutuja/wtka1i652mt5wkzu5oqq",
        "SaurabhStudio/Kunal X Rutuja/iupfziuwb1rxvyymmvok",
        "SaurabhStudio/Kunal X Rutuja/eeoieqyc1wf3xw1ywcev",
        "SaurabhStudio/Kunal X Rutuja/pk8ty7ozzsq37orln05m",
        "SaurabhStudio/Kunal X Rutuja/lza7nnfmfu7u6uqet5fr",
        "SaurabhStudio/Kunal X Rutuja/qqyptrz2kqxjqxflg3vf",
        "SaurabhStudio/Kunal X Rutuja/krcwxwb3fn8qpmln5f5e"
      ]
    },
    "sumit-mansi": {
      title: "Sumit 💖 Mansi",
      photos: [
        "SaurabhStudio/Sumit X Mans/evcol5l3fwwc7fin8zry",
        "SaurabhStudio/Sumit X Mans/ep15op98plnyow5mrce1",
        "SaurabhStudio/Sumit X Mans/bkqqvgzh1vkallli3geo",
        "SaurabhStudio/Sumit X Mans/r6xcokkqy9n866krdv9p",
        "SaurabhStudio/Sumit X Mans/kpophmmxsjpojdj7vlw3",
        "SaurabhStudio/Sumit X Mans/kdrksfplflnougut3icp",
        "SaurabhStudio/Sumit X Mans/uaesftpttem6oavsunld",
        "SaurabhStudio/Sumit X Mans/e3npx6c7qvitpxsl4dt6",
        "SaurabhStudio/Sumit X Mans/fy2juejtlp5nho0xzh3x",
        "SaurabhStudio/Sumit X Mans/wgrz5bemkaghcb0cipnu"
      ]
    },
    "prathamesh-samiksha": {
      title: "Prathamesh 💖 Samiksha",
      photos: [
        "SaurabhStudio/Prathamesh X Samiksha/ueosbrzwnfanjefnij7y",
        "SaurabhStudio/Prathamesh X Samiksha/xiagdxxpps8wggx33dyg",
        "SaurabhStudio/Prathamesh X Samiksha/hdj3gtrhknrjh1zp8pkb",
        "SaurabhStudio/Prathamesh X Samiksha/vbk1zyob4b9tjhqemlio",
        "SaurabhStudio/Prathamesh X Samiksha/n4idhus2lcevyb284qkg",
        "SaurabhStudio/Prathamesh X Samiksha/gkb9fdhfjbofysqvd0un",
        "SaurabhStudio/Prathamesh X Samiksha/nspqykcnoantw7rhy6ek",
        "SaurabhStudio/Prathamesh X Samiksha/qd3fsgema3y8vl7rjgwy",
        "SaurabhStudio/Prathamesh X Samiksha/yenasuogjeuueuubdiuy",
        "SaurabhStudio/Prathamesh X Samiksha/k0kewkx1y8ooffvrjsdl",
        "SaurabhStudio/Prathamesh X Samiksha/msmjyblmcxqduwpq1slj",
        "SaurabhStudio/Prathamesh X Samiksha/qt20ehvf52owkqvsgozl",
        "SaurabhStudio/Prathamesh X Samiksha/t9iodmpya5nwcom3x9ri",
        "SaurabhStudio/Prathamesh X Samiksha/pjshxjfttn6rdgx0flyd",
        "SaurabhStudio/Prathamesh X Samiksha/lxwkfp7hqtipkj2jycmw",
        "SaurabhStudio/Prathamesh X Samiksha/aw0nddqkwqlplldrvcdh",
        "SaurabhStudio/Prathamesh X Samiksha/iezokzqt5uqe3cqr361l",
        "SaurabhStudio/Prathamesh X Samiksha/rnolxcbhwecovccbk4li",

        "SaurabhStudio/Prathamesh X Samiksha/gk27xhux8add3wzvyvxw",
        "SaurabhStudio/Prathamesh X Samiksha/owfw1h8yrgmjvgbyktpu"
      ]
    },
    "Kalpesh-Kalyani": {
      title: "Kalpesh 💖 Kalyani",
      photos: [
        "SaurabhStudio/Kalpesh X Kalyani/rvhesbk3msczovhv36w6",
        "SaurabhStudio/Kalpesh X Kalyani/scvnivdv5p3ghqgnke32",
        "SaurabhStudio/Kalpesh X Kalyani/qs78tliaaa8ojgnhcrl8",
        "SaurabhStudio/Kalpesh X Kalyani/t3xls4guesclaiecsboi",
        "SaurabhStudio/Kalpesh X Kalyani/nlatwculu9rjno25gyyf",
        "SaurabhStudio/Kalpesh X Kalyani/aieqeqwxsllblop9a8af",
        "SaurabhStudio/Kalpesh X Kalyani/pswchevxugu5mv2p923p",
        "SaurabhStudio/Kalpesh X Kalyani/hugj9fu3frm5xijlpsuc",
        "SaurabhStudio/Kalpesh X Kalyani/vvxfz0sll3eyufrme4vb",
        "SaurabhStudio/Kalpesh X Kalyani/tdzs3bhyvplmiktfflxr",
        "SaurabhStudio/Kalpesh X Kalyani/j5mssgmeosz2tzfjduzv",
        "SaurabhStudio/Kalpesh X Kalyani/npvujbh1ky025fnucogx",
        "SaurabhStudio/Kalpesh X Kalyani/bspgpwguhfetiusmmowo",
        "SaurabhStudio/Kalpesh X Kalyani/rtzbuyuoiagyg0qzk90m",
        "SaurabhStudio/Kalpesh X Kalyani/inv4lburf85lcvqzrh25",
        "SaurabhStudio/Kalpesh X Kalyani/v4ds9tmlojtfkdajkhh4",
        "SaurabhStudio/Kalpesh X Kalyani/j4ytzhqprpo4d8bkcqnh",
        "SaurabhStudio/Kalpesh X Kalyani/oen5rqsvupqwvxan9v16",
        "SaurabhStudio/Kalpesh X Kalyani/mgih6djasq58ykc54gnz",

        "SaurabhStudio/Kalpesh X Kalyani/obgaoihsekgazvytyc5j",
        "SaurabhStudio/Kalpesh X Kalyani/qjazciddwdzy4swoztse",
        "SaurabhStudio/Kalpesh X Kalyani/uhdck7wn5dl4akpyynp2", 
        "SaurabhStudio/Kalpesh X Kalyani/fgfj9bmamwu9y38cltos",
        "SaurabhStudio/Kalpesh X Kalyani/m9pihndxz6rrcosoabhm",
        "SaurabhStudio/Kalpesh X Kalyani/tvtgbtxxjxdpxpd1cer1",
        "SaurabhStudio/Kalpesh X Kalyani/upojxj10jk8whgkensnl",
        "SaurabhStudio/Kalpesh X Kalyani/jplkdancaaflvow7njxh",
        "SaurabhStudio/Kalpesh X Kalyani/liz5unc0bjrmgebnd0np",
        "SaurabhStudio/Kalpesh X Kalyani/og1buxxn6kcrc4qyknk2",

      ]
    },
    "rohan-mrunmayee": {
      title: "Rohan 💖 Mrunmayee",
      photos: [
        "SaurabhStudio/Rohan X Mrunmayee/eomfnx7vdtaxlms1mta3",
        "SaurabhStudio/Rohan X Mrunmayee/snjjqeah0fstynkoquu9",
        "SaurabhStudio/Rohan X Mrunmayee/nsznbpv3khnyrwu1iq9s",
        "SaurabhStudio/Rohan X Mrunmayee/e72ucsz722gcvmavpmd2",
        "SaurabhStudio/Rohan X Mrunmayee/wmyjjdkzlmrqii1kycwr",
        "SaurabhStudio/Rohan X Mrunmayee/j90svubbmfstxpmvvfrn",
        "SaurabhStudio/Rohan X Mrunmayee/odpsfrmzexfip9pkagk4",
        "SaurabhStudio/Rohan X Mrunmayee/owkks04fhuozq9gcku9n",
        "SaurabhStudio/Rohan X Mrunmayee/egd2vjjoqrk8cq8tradm",
        "SaurabhStudio/Rohan X Mrunmayee/vjsbdpwkelijutderh77",
        "SaurabhStudio/Rohan X Mrunmayee/ey5cktozw8dqdvj5fc6s",
        "SaurabhStudio/Rohan X Mrunmayee/atvwjpnr8bmlytvw5ejz",
        "SaurabhStudio/Rohan X Mrunmayee/bsv2lx0hxoltaf1s1cuc",
        "SaurabhStudio/Rohan X Mrunmayee/ub1g6yt5dlpq3bzsgmza",
        "SaurabhStudio/Rohan X Mrunmayee/huggg3c1gblbnwrgunlk",
      
          "SaurabhStudio/Rohan X Mrunmayee/hbkw5h5z8vapnjyqvzj0",
          "SaurabhStudio/Rohan X Mrunmayee/biv1vaxuh5locjycvt0q",
          "SaurabhStudio/Rohan X Mrunmayee/fhgtqzalpum2mulcctcr",
          "SaurabhStudio/Rohan X Mrunmayee/nwvkfsbwe4xivup9xcnf",
          "SaurabhStudio/Rohan X Mrunmayee/gbmu79svysjajkz9wfai",
          "SaurabhStudio/Rohan X Mrunmayee/k6yzhqzrbibpizipvowv",
          "SaurabhStudio/Rohan X Mrunmayee/gsfautpvf76ov6mc7up2",

          "SaurabhStudio/Rohan X Mrunmayee/rya3nvf4kbgmh5j9tbhs"


      ]
    },
  };

  function WeddingDetailPage() {
    const { weddingId } = useParams();
    const weddingInfo = weddingData[weddingId];
    
    const [modalOpen, setModalOpen] = useState(false);
    const [activeImage, setActiveImage] = useState("");
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
      // Loading animation
      const timer = setTimeout(() => setIsLoading(false), 2000);
      return () => clearTimeout(timer);
    }, []);

    const openModal = (imgUrl, index) => {
      setActiveImage(imgUrl);
      setCurrentImageIndex(index);
      setModalOpen(true);
    };

    const closeModal = () => {
      setModalOpen(false);
      setActiveImage("");
    };

    const navigateImage = (direction) => {
      const newIndex = direction === 'next' 
        ? (currentImageIndex + 1) % weddingInfo.photos.length
        : (currentImageIndex - 1 + weddingInfo.photos.length) % weddingInfo.photos.length;
      
      const newImgUrl = `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${CLOUDINARY_TRANSFORMATIONS}/${weddingInfo.photos[newIndex]}`;
      setActiveImage(newImgUrl);
      setCurrentImageIndex(newIndex);
    };

    if (!weddingInfo) {
      return (
        <section className="px-4 sm:px-6 md:px-10 py-20 text-black max-w-screen-2xl mx-auto" style={{ backgroundColor: '#F0E9E0' }}>
          <div className="text-center">
            <h2 className="text-4xl sm:text-5xl md:text-6xl mb-6 font-semibold">
              Wedding Not Found
            </h2>
            <p className="text-xl text-gray-600">
              Sorry, we couldn't find the wedding you're looking for.
            </p>
          </div>
        </section>
      );
    }

    if (isLoading) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center" style={{ backgroundColor: '#F0E9E0' }}>
          {/* Loading Spinner */}
          <div className="relative mb-8">
            <div 
              className="w-16 h-16 border-4 border-t-4 rounded-full animate-spin"
              style={{ 
                borderColor: '#b49e64',
                borderTopColor: 'transparent'
              }}
            ></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div 
                className="w-6 h-6 rounded-full animate-pulse"
                style={{ backgroundColor: '#b49e64' }}
              ></div>
            </div>
          </div>
          
          {/* Couple Name */}
          <div 
            className="text-2xl font-semibold px-6 py-3 rounded-lg"
            style={{ 
              color: '#b49e64',
              backgroundColor: 'rgba(180, 158, 100, 0.1)',
              border: `1px solid #b49e64`
            }}
          >
            {weddingInfo.title}
          </div>
          
          <p className="text-lg mt-4" style={{ color: '#b49e64' }}>
            Loading beautiful moments...
          </p>
        </div>
      );
    }

    return (
      <section 
        className="px-4 sm:px-6 md:px-10 py-20 text-black max-w-screen-xxl mx-auto min-h-screen"
        style={{ backgroundColor: '#F0E9E0' }}
      >
        {/* Title */}
        <h2 
          className="text-4xl sm:text-5xl md:text-6xl text-center mb-16 font-semibold"
          style={{ color: '#b49e64' }}
        >
          {weddingInfo.title}
        </h2>

        {/* Gallery - Masonry Layout */}
        {weddingInfo.photos.length === 0 ? (
          <p className="text-center text-xl text-gray-600">
            No photos found for this wedding.
          </p>
        ) : (
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
            {weddingInfo.photos.map((publicId, index) => {
              const imgUrl = `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${CLOUDINARY_TRANSFORMATIONS}/${publicId}`;
              return (
                <div
                  key={index}
                  className="break-inside-avoid overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-[1.02]"
                  onClick={() => openModal(imgUrl, index)}
                  style={{ backgroundColor: '#ffffff' }}
                >
                  <img
                    src={imgUrl}
                    alt={`${weddingInfo.title} Wedding Photo ${index + 1}`}
                    className="w-full h-auto object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                    loading="lazy"
                    style={{ maxHeight: '500px' }}
                  />
                </div>
              );
            })}
          </div>
        )}

        {/* Modal for full-screen view */}
        {modalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
            {/* Image */}
            <div className="relative max-w-full max-h-full flex items-center justify-center">
              <img
                src={activeImage}
                alt="Full Screen"
                className="max-w-[90vw] max-h-[90vh] object-contain rounded-lg shadow-2xl"
              />
              
              {/* Navigation Buttons */}
              {weddingInfo.photos.length > 1 && (
                <>
                  <button
                    onClick={() => navigateImage('prev')}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full transition-all duration-300 hover:bg-white/20"
                    style={{ backgroundColor: 'rgba(180, 158, 100, 0.8)', color: 'white' }}
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  
                  <button
                    onClick={() => navigateImage('next')}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full transition-all duration-300 hover:bg-white/20"
                    style={{ backgroundColor: 'rgba(180, 158, 100, 0.8)', color: 'white' }}
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>
            
            {/* Close button */}
            <button
              onClick={closeModal}
              className="absolute top-6 right-6 p-3 rounded-full transition-all duration-300 hover:bg-red-600"
              style={{ backgroundColor: 'rgba(180, 158, 100, 0.8)', color: 'white' }}
            >
              <X className="w-6 h-6" />
            </button>
            
            {/* Image counter */}
            <div 
              className="absolute bottom-6 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-full text-white text-sm font-medium"
              style={{ backgroundColor: 'rgba(180, 158, 100, 0.8)' }}
            >
              {currentImageIndex + 1} of {weddingInfo.photos.length}
            </div>
          </div>
        )}

        {/* Back button */}
        <div className="mt-16 flex justify-center">
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg text-lg font-medium transition-all duration-300 hover:shadow-lg transform hover:scale-105"
            style={{ 
              backgroundColor: '#b49e64', 
              color: 'white'
            }}
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Gallery
          </button>
        </div>
      </section>
    );
  }

  export default WeddingDetailPage;