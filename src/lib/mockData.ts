export interface PlacementInfo {
  avgPackage: number;      // in INR per annum
  highestPackage: number;  // in INR per annum
  topRecruiters: string[];
}

export interface ReviewInfo {
  author: string;
  rating: number;
  comment: string;
}

export interface College {
  id: number;
  name: string;
  location: string;
  state: string;
  fees: number;           // in INR per annum
  rating: number;
  overview: string;
  courses: string[];
  placements: PlacementInfo;
  reviews: ReviewInfo[];
}

export const mockColleges: College[] = [
  {
    id: 1,
    name: "Indian Institute of Technology (IIT), Bombay",
    location: "Mumbai",
    state: "Maharashtra",
    fees: 220000,
    rating: 4.8,
    overview: "Established in 1958, IIT Bombay is one of the premier engineering institutes in India, known for its cutting-edge research, world-class academic programs, and outstanding campus life. It is situated on a beautiful campus in Powai, Mumbai, flanked by the Vihar and Powai lakes. The institute attracts the top rankers from the JEE Advanced exam annually.",
    courses: [
      "Computer Science & Engineering",
      "Electrical Engineering",
      "Mechanical Engineering",
      "Aerospace Engineering",
      "Chemical Engineering",
      "Metallurgical Engineering"
    ],
    placements: {
      avgPackage: 2180000,
      highestPackage: 16000000,
      topRecruiters: ["Google", "Microsoft", "Qualcomm", "TCS", "Rubrik", "Optiver", "Sony"]
    },
    reviews: [
      {
        author: "Rahul Sharma (B.Tech CSE, Batch of 2024)",
        rating: 5,
        comment: "Unmatched academic environment and campus life. The technical clubs, culture fests (Mood Indigo), and placement opportunities are stellar."
      },
      {
        author: "Priya Patel (B.Tech EE, Batch of 2023)",
        rating: 4.5,
        comment: "Rigorous curriculum and demanding grading, but the exposure, research opportunities, and peer group are completely worth it."
      },
      {
        author: "Arjun Mehta (B.Tech ME, Batch of 2025)",
        rating: 4.8,
        comment: "Excellent infrastructure, highly qualified faculty, and top-tier labs. The entrepreneurial culture here is very strong."
      }
    ]
  },
  {
    id: 2,
    name: "Indian Institute of Technology (IIT), Delhi",
    location: "New Delhi",
    state: "Delhi",
    fees: 225000,
    rating: 4.7,
    overview: "Located in the heart of India's capital city, IIT Delhi is renowned for its academic excellence, strong alumni network, and vibrant startup ecosystem. The institution has contributed significantly to national and international technological advancements and remains a dream destination for engineering aspirants across the country.",
    courses: [
      "Computer Science & Engineering",
      "Electrical Engineering",
      "Civil Engineering",
      "Biotechnology & Biochemical Engineering",
      "Textile Technology",
      "Production & Industrial Engineering"
    ],
    placements: {
      avgPackage: 2050000,
      highestPackage: 15000000,
      topRecruiters: ["Microsoft", "Goldman Sachs", "Intel", "Uber", "Amazon", "Standard Chartered"]
    },
    reviews: [
      {
        author: "Amit Verma (B.Tech CSE, Batch of 2023)",
        rating: 4.8,
        comment: "Amazing peer group. Highly competitive environment but very collaborative project work. Placements are a breeze if you maintain a decent CGPA."
      },
      {
        author: "Rohan Das (B.Tech Civil, Batch of 2024)",
        rating: 4.6,
        comment: "Professors are top-notch and the campus is clean. Extensive opportunities to do interdisciplinary research or venture into product management."
      }
    ]
  },
  {
    id: 3,
    name: "Birla Institute of Technology and Science (BITS), Pilani",
    location: "Pilani",
    state: "Rajasthan",
    fees: 550000,
    rating: 4.6,
    overview: "BITS Pilani is a premier private university in India, renowned for its flexible academic structure, including the famous 'no-attendance' policy and the 'Practice School' internship program. It has produced numerous successful startup founders and industry executives, fostering a highly independent and entrepreneurial campus culture.",
    courses: [
      "Computer Science",
      "Electronics & Communication Engineering",
      "Mechanical Engineering",
      "Chemical Engineering",
      "Civil Engineering",
      "Mathematics (Dual Degree)"
    ],
    placements: {
      avgPackage: 1820000,
      highestPackage: 6000000,
      topRecruiters: ["Apple", "Nvidia", "Oracle", "Cisco", "Adobe", "JPMorgan Chase"]
    },
    reviews: [
      {
        author: "Rohan Gupta (B.E. Computer Science, Batch of 2023)",
        rating: 4.5,
        comment: "The zero attendance policy gives you freedom to pursue interests, and the Practice School ensures you get 6 months of corporate experience before graduating."
      },
      {
        author: "Meera Nair (B.E. EEE, Batch of 2024)",
        rating: 4.7,
        comment: "The campus is quiet and serene, far from city noise. Great laboratory equipment and extremely helpful seniors who guide you in everything."
      }
    ]
  },
  {
    id: 4,
    name: "Delhi Technological University (DTU)",
    location: "New Delhi",
    state: "Delhi",
    fees: 219000,
    rating: 4.4,
    overview: "Formerly known as Delhi College of Engineering (DCE), DTU is one of India's oldest and most prestigious engineering institutions, established in 1941. It is famous for its relaxed academic workload relative to IITs and its exceptional placement record, particularly in tech roles, attracting top students from northern India.",
    courses: [
      "Computer Engineering",
      "Software Engineering",
      "Information Technology",
      "Electronics & Communication Engineering",
      "Mechanical Engineering",
      "Environmental Engineering"
    ],
    placements: {
      avgPackage: 1540000,
      highestPackage: 6400000,
      topRecruiters: ["Google", "Amazon", "Microsoft", "Morgan Stanley", "Uber", "Flipkart"]
    },
    reviews: [
      {
        author: "Sneha Sen (B.Tech Software Engg, Batch of 2024)",
        rating: 4.3,
        comment: "Superb placements and great campus life. Being in Delhi, we get immense industry exposure and internships. The campus is green and expansive."
      },
      {
        author: "Vikram Malhotra (B.Tech Mech, Batch of 2022)",
        rating: 4.5,
        comment: "The alumni network is incredibly strong. You can find DCE/DTU alumni in the top tiers of almost every global tech company."
      }
    ]
  },
  {
    id: 5,
    name: "Vellore Institute of Technology (VIT)",
    location: "Vellore",
    state: "Tamil Nadu",
    fees: 198000,
    rating: 4.1,
    overview: "Vellore Institute of Technology (VIT) is a major private research university located in Vellore, Tamil Nadu. It is highly regarded for its state-of-the-art infrastructure, diverse student body, and extensive international relations. VIT offers a highly flexible credit system (FFCS), allowing students to choose their own slots and faculties.",
    courses: [
      "Computer Science & Engineering",
      "Information Technology",
      "Electronics & Communication",
      "Mechanical Engineering",
      "Biotechnology",
      "Electrical & Electronics"
    ],
    placements: {
      avgPackage: 850000,
      highestPackage: 4400000,
      topRecruiters: ["Cognizant", "Wipro", "Infosys", "TCS", "Accenture", "Intel", "Microsoft"]
    },
    reviews: [
      {
        author: "Karthik S. (B.Tech CSE, Batch of 2023)",
        rating: 4.0,
        comment: "Excellent infrastructure, but the campus can feel crowded due to the large intake. Placements are very systematic and almost everyone gets placed."
      },
      {
        author: "Riya Kapoor (B.Tech Biotech, Batch of 2025)",
        rating: 4.2,
        comment: "The labs are advanced, and the research focus is high. Strict hostel rules, but you adjust. Great international transfer programs."
      }
    ]
  },
  {
    id: 6,
    name: "National Institute of Technology (NIT), Trichy",
    location: "Tiruchirappalli",
    state: "Tamil Nadu",
    fees: 145000,
    rating: 4.5,
    overview: "Consistently ranked as the top National Institute of Technology (NIT) in India, NIT Trichy offers top-tier academic standards, research, and excellent placements. The campus spans over 800 acres and offers an outstanding environment for academic and personal growth.",
    courses: [
      "Computer Science & Engineering",
      "Electronics & Communication Engineering",
      "Production Engineering",
      "Chemical Engineering",
      "Electrical & Electronics Engineering",
      "Metallurgical & Materials Engineering"
    ],
    placements: {
      avgPackage: 1600000,
      highestPackage: 5200000,
      topRecruiters: ["Samsung", "L&T", "Texas Instruments", "PwC", "Amazon", "Oracle"]
    },
    reviews: [
      {
        author: "Ananya Iyer (B.Tech CSE, Batch of 2024)",
        rating: 4.6,
        comment: "Excellent campus life and placement records. Pragyan (the tech fest) and Festember (the cultural fest) are major highlights of the year."
      },
      {
        author: "Girish Nair (B.Tech Production, Batch of 2023)",
        rating: 4.4,
        comment: "Very strong core engineering placements. Practical workshops and tie-ups with industries like BHEL make learning highly industrial."
      }
    ]
  },
  {
    id: 7,
    name: "College of Engineering, Guindy (CEG)",
    location: "Chennai",
    state: "Tamil Nadu",
    fees: 50000,
    rating: 4.3,
    overview: "Established in 1794, the College of Engineering, Guindy is one of the oldest and most prestigious engineering colleges in Asia. Affiliated with Anna University, it provides high-quality education at extremely affordable rates and has a legacy of producing legendary engineers and leaders.",
    courses: [
      "Information Technology",
      "Computer Science & Engineering",
      "Geoinformatics",
      "Printing Technology",
      "Mechanical Engineering",
      "Mining Engineering"
    ],
    placements: {
      avgPackage: 800000,
      highestPackage: 3600000,
      topRecruiters: ["Cisco", "Qualcomm", "Caterpillar", "Ford", "TCS", "Hyundai"]
    },
    reviews: [
      {
        author: "Vignesh R. (B.Tech IT, Batch of 2024)",
        rating: 4.2,
        comment: "Extremely affordable fees and has a very strong reputation in Tamil Nadu. The historic campus in Chennai offers a great feeling of pride."
      },
      {
        author: "Nandhini K. (B.E. CSE, Batch of 2023)",
        rating: 4.4,
        comment: "A legacy brand. Faculty are experienced, though the curriculum could be modernized. Outstanding research opportunities and peer circle."
      }
    ]
  },
  {
    id: 8,
    name: "Manipal Institute of Technology (MIT)",
    location: "Manipal",
    state: "Karnataka",
    fees: 425000,
    rating: 4.2,
    overview: "Manipal Institute of Technology, a constituent college of Manipal Academy of Higher Education (MAHE), offers a vibrant student life, state-of-the-art laboratory facilities, and robust industrial collaborations. Set in the beautiful student town of Manipal, it is known for having a cosmopolitan student culture.",
    courses: [
      "Computer Science & Engineering",
      "Data Science & Engineering",
      "Aeronautical Engineering",
      "Mechatronics Engineering",
      "Information Technology",
      "Biomedical Engineering"
    ],
    placements: {
      avgPackage: 1250000,
      highestPackage: 5400000,
      topRecruiters: ["Microsoft", "Dell", "Philips", "Schneider Electric", "TCS", "Accenture"]
    },
    reviews: [
      {
        author: "Divya Hegde (B.Tech CSE, Batch of 2024)",
        rating: 4.3,
        comment: "Beautiful university town with a great climate. The student culture is highly progressive and cooperative. Lab facilities are open 24/7."
      },
      {
        author: "Sidharth Roy (B.Tech Aero, Batch of 2023)",
        rating: 4.1,
        comment: "Strong support for student projects like Formula Manipal and AeroMIT. Placements are decent, especially for tech and core aeronautics."
      }
    ]
  },
  {
    id: 9,
    name: "National Institute of Technology (NIT), Surathkal",
    location: "Surathkal",
    state: "Karnataka",
    fees: 150000,
    rating: 4.5,
    overview: "Located right on the shores of the Arabian Sea in Karnataka, NIT Surathkal (formerly KREC) is one of the premier public engineering institutes in India. It is highly valued for its academic rigor, exceptional student clubs, and a unique campus that features its own private beach.",
    courses: [
      "Computer Science & Engineering",
      "Information Technology",
      "Mining Engineering",
      "Metallurgical & Materials Engineering",
      "Chemical Engineering",
      "Mechanical Engineering"
    ],
    placements: {
      avgPackage: 1580000,
      highestPackage: 5150000,
      topRecruiters: ["Microsoft", "Uber", "ISRO", "De Shaw", "Wells Fargo", "Qualcomm"]
    },
    reviews: [
      {
        author: "Sudeep K. (B.Tech IT, Batch of 2024)",
        rating: 4.7,
        comment: "Having a private beach inside the campus is a dream! Academics can be tough, but the placements and the natural beauty of the place balance it out."
      },
      {
        author: "Aishwarya M. (B.Tech Mining, Batch of 2023)",
        rating: 4.3,
        comment: "One of the few top colleges offering Mining Engineering. Highly experienced professors, excellent alumni network, and great core placements."
      }
    ]
  },
  {
    id: 10,
    name: "Jadavpur University",
    location: "Kolkata",
    state: "West Bengal",
    fees: 10000,
    rating: 4.4,
    overview: "Jadavpur University in Kolkata is a premier state-funded university known for its exceptionally high-quality academic output, extremely low fees structure, and strong democratic student culture. It is frequently recognized as one of the best return-on-investment (ROI) institutions for engineering in India.",
    courses: [
      "Computer Science & Engineering",
      "Electronics & Telecommunication",
      "Power Engineering",
      "Food Technology & Biochemical Engineering",
      "Mechanical Engineering",
      "Chemical Engineering"
    ],
    placements: {
      avgPackage: 1100000,
      highestPackage: 4800000,
      topRecruiters: ["PwC", "Texas Instruments", "Wipro", "Samsung", "Schlumberger", "Capgemini"]
    },
    reviews: [
      {
        author: "Arpan Dey (B.E. CSE, Batch of 2023)",
        rating: 4.5,
        comment: "Unbelievable ROI. I completed my B.E. in less than 40,000 INR total fees and landed a package worth 18 LPA. Highly dedicated faculty."
      },
      {
        author: "Tanima Sen (B.E. ETCE, Batch of 2024)",
        rating: 4.3,
        comment: "Excellent culture and freedom. You learn as much outside the classroom as inside. Very strong placement and internship record in East India."
      }
    ]
  }
];
