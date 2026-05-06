// app/index.jsx

import { useRouter } from "expo-router";
import { useEffect, useState } from "react";

export default function Splash() {
  const router = useRouter();

  /* 🔥 PROFILES */
  const profiles = [
    {
      name: "Viewer",
      image: "https://i.pravatar.cc/100?img=1",
    },

    {
      name: "User2",
      image: "https://i.pravatar.cc/100?img=2",
    },
  ];

  /* 🔥 DYNAMIC HERO DATA */
  const shows = [
    {
      title: "BATSMANS",
      rating: "8.7",
      image:
        "https://cdn.mos.cms.futurecdn.net/2NBcYamXxLpvA77ciPfKZW-970-80.jpg.webp",
    },

    {
      title: "DUNE",
      rating: "5.6",
      image:
        "https://dunenovels.com/wp-content/uploads/2020/11/WindsofDune-2.jpg",
    },

    {
      title: "STRANGER THINGS",
      rating: "9.1",
      image:
        "https://4kwallpapers.com/images/walls/thumbs_2t/25038.jpg",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [focusIndex, setFocusIndex] = useState(0);

  /* 🔥 AUTO CHANGE BACKGROUND */
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % shows.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      
      {/* 🔥 BACKGROUND IMAGES */}
      {shows.map((show, i) => (
        <div
          key={i}
          style={{
            ...styles.bgImage,

            opacity: current === i ? 1 : 0,

            backgroundImage: `
              linear-gradient(
                to right,
                rgba(0,0,0,0.95),
                rgba(0,0,0,0.7),
                transparent 70%
              ),

              linear-gradient(
                to top,
                rgba(0,0,0,1),
                rgba(0,0,0,0.7),
                transparent 50%
              ),

              url(${show.image})
            `,
          }}
        />
      ))}

      {/* 🔥 LEFT SIDE */}
      <div style={styles.left}>
        <h1 style={styles.logo}>
          SABOTV
        </h1>

        <p style={styles.heading}>
          Who’s watching?
        </p>

        <div style={styles.profileList}>
          
          {/* 🔥 PROFILES */}
          {profiles.map((profile, i) => (
            <div
              key={i}
              onMouseEnter={() => setFocusIndex(i)}
              onClick={() => {
                localStorage.setItem(
                  "profile",
                  profile.name
                );

                router.push("/home");
              }}
              style={{
                ...styles.profile,

                transform:
                  focusIndex === i
                    ? "scale(1.05)"
                    : "scale(1)",
              }}
            >
              <img
                src={profile.image}
                style={{
                  ...styles.avatar,

                  border:
                    focusIndex === i
                      ? "3px solid white"
                      : "3px solid transparent",

                  transform:
                    focusIndex === i
                      ? "scale(1.1)"
                      : "scale(1)",
                }}
              />

              <p style={styles.profileName}>
                {profile.name}
              </p>
            </div>
          ))}

          {/* 🔥 ADD PROFILE */}
          <div
            onMouseEnter={() =>
              setFocusIndex(profiles.length)
            }
            style={styles.profile}
          >
            <div
              style={{
                ...styles.addCircle,

                border:
                  focusIndex === profiles.length
                    ? "2px solid white"
                    : "2px solid #888",

                transform:
                  focusIndex === profiles.length
                    ? "scale(1.1)"
                    : "scale(1)",
              }}
            >
              +
            </div>
          </div>
        </div>
      </div>

      {/* 🔥 RIGHT HERO TEXT */}
      <div style={styles.right}>
        <h1 style={styles.title}>
          {shows[current].title}
        </h1>

        {/* <p style={styles.sub}>
          NEW SEASON
        </p> */}

        <p style={styles.meta}>
          Show • Adventure • Thriller • Action • Drama
        </p>

        <p style={styles.meta}>
  ⭐ {shows[current].rating} • English • 18+ • 2020
</p>

<button style={styles.moreBtn}>
  ⓘ More Info
</button>
      </div>
    </div>
  );
}

/* 🔥 STYLES */
const styles = {
  /* 🔥 MAIN CONTAINER */
  container: {
    width: "100%",
    height: "100vh",
    overflow: "hidden",
    position: "relative",
    background: "black",
    fontFamily: "sans-serif",
  },

  /* 🔥 BACKGROUND */
  bgImage: {
    position: "absolute",
    inset: 0,

    backgroundSize: "cover",
    backgroundPosition: "center",

    transition: "opacity 1.5s ease",
  },

  /* 🔥 LEFT SIDE */
  left: {
    position: "absolute",
    left: "90px",
    top: "50px",
    zIndex: 10,
  },

  logo: {
    color: "white",
    fontSize: "32px",
    marginBottom: "10px",
  },

  heading: {
    color: "#ddd",
    marginBottom: "30px",
    fontSize: "13px",
  },

  /* 🔥 PROFILE LIST */
  profileList: {
    display: "column",
    gap: "25px",

  },

  /* 🔥 PROFILE */
  profile: {
    color: "white",
    textAlign: "center",
    cursor: "pointer",
    transition: "0.3s ease",
  },

  /* 🔥 AVATAR */
  avatar: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    objectFit: "cover",

    transition: "0.3s ease",
  },

  profileName: {
    marginTop: "5px",
  },

  /* 🔥 ADD BUTTON */
  addCircle: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    marginLeft: "38px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",

    fontSize: "20px",
    color: "white",

    transition: "0.3s ease",
  },

  /* 🔥 RIGHT SIDE */
  right: {
    position: "absolute",
    right: "90px",
    bottom: "60px",

    zIndex: 10,
    textAlign: "right",
  },

  title: {
  color: "white",
  fontSize: "54px",
  fontWeight: "700",
  marginBottom: "8px", // 🔥 reduced gap
},

  sub: {
    color: "#ddd",
    marginTop: "10px",
    fontSize: "18px",
  },

  meta: {
    color: "#bbb",
    fontSize: "14px",
     marginTop: "6px",
  },

  moreBtn: {
  background: "rgba(120,120,120,0.4)",
  border: "1px solid rgba(255,255,255,0.2)",
  color: "white",
  padding: "12px 22px",
  borderRadius: "10px",
  fontSize: "15px",
  cursor: "pointer",
  backdropFilter: "blur(5px)",
  transition: "0.3s ease",
},
};