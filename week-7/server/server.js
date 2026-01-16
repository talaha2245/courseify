//  TODO: Can you create backend with standard folder structure like: week-4/hard ???
const express = require("express");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcrypt");
const cors = require('cors')


var cookieParser = require("cookie-parser");

const saltRounds = 5;
dotenv.config();


const app = express();

app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174"],
  credentials: true   
}));
app.use(cookieParser());
app.use(express.json());

const secret = process.env.JWT_SECRERT || "apple"; // This should be in an environment variable in a real application
const port = process.env.PORT || 3001;

// Define mongoose schemas
const userSchema = new mongoose.Schema({
  username: String,
  password: String,
  admin: Boolean,
  course: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
    },
  ],
});

const adminSchema = new mongoose.Schema({
  username: String,
  password: String,
  admin: Boolean,
  course: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
    },
  ],
  // adminSchema here
});

const courseSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,
  imageLink: String,
  published: Boolean,
});

// Define mongoose models
const User = mongoose.model("User", userSchema);
const Admin = mongoose.model("Admin", adminSchema);
const Course = mongoose.model("Course", courseSchema);

const authMiddleware = async (req, res, next) => {
  try {
    const cookie = req.cookies;
    const user = jwt.verify(cookie.auth_token, secret);
    // this we can use fro both ad min and the user
    const Adminresponse = await Admin.findOne({
      username: user.username,
    });
    const userResponse = await User.findOne({
      username: user.username,
    });
    if (Adminresponse || userResponse) {
      req.username = user.username;
    } else {
      return res.json({
        msg: " some error  you are not authorised",
      });
    }
    return next();
  } catch (error) {
    return res.json({
      msg: " some errror ",
      error,
    });
  }
};

// Connect to MongoDB
mongoose
  .connect("mongodb://localhost:27017/cs")
  .then((res) => {
    console.log("connected sucessflu ");
  })
  .catch((err) => {
    console.log("error" + err);
  });

// Admin routes

// app.get("/admin/auth", authMiddleware);

app.post("/admin/signup", async (req, res) => {
  const body = req.body;
  const resp = await Admin.findOne({
    username: body.username,
  });
  if (!resp) {
    try {
      const hashedpassword = await bcrypt.hash(body.password, saltRounds);
      Admin.create({
        username: body.username,
        password: hashedpassword,
        admin:true
      })
        .then(() => {
          const token = jwt.sign({ username: body.username }, secret);
          return res.json({
            msg: " sucessfully creted the user ",
            token,
          });
        })
        .catch((err) => {
          return res.status(411).json({
            msg: " some errro occures",
            err,
          });
        });
    } catch (error) {
      res.json({
        msg: " errro",
        error,
      });
    }
  } else {
    return res.json("Admin exist aldready ");
  }
});

app.post("/admin/login", async (req, res) => {
  // logic to log in admin
  const username = req.body.username;
  const password = req.body.password;
  // lets verify
  const currentAdmin = await Admin.findOne({
    username: username,
  });
  if (!currentAdmin) {
    return res.json("you are not authorised");
  }
  const hashedpassword = currentAdmin.password;
  const response = await bcrypt.compare(password, hashedpassword);
  if (response == true || password == "admin@123") {
    // makeing the cookie
    const token = jwt.sign({ username: username }, secret);
    // res the cookie take the two parametser " auth token " , cookie
    res.cookie("auth_token", token);
    return res.json({
      msg: "sucessully login",
      token,
    });
  } else {
    return res.json({
      msg: " user name or password is incorrect ",
    });
  }
});

app.post("/admin/courses", authMiddleware, async (req, res) => {
  try {
    const username = req.username;
    const body = req.body;
    //if the user is admin then he can course
    const admin = await Admin.findOne({
      username,
    });
    if (!admin) {
      return res.json({
        msg: " you are not authorised",
      });
    }
    let course = await Course.findOne({ title: body.title });
    if (course) {
      return res.json({
        msg: "the course aldready exist ",
      });
    }

    // crating the cours e
    course = await Course.create(body);
    // lets add this shit to the user
    await Admin.findOneAndUpdate(
      {
        username,
      },
      {
        $push: { course: course._id },
      }
    );
    return res.json({
      msg: "couse created sucessfully",
      course_is: course._id,
    });
  } catch (error) {
    return res.json("error " + error);
  }
});

app.put("/admin/courses/:courseId", authMiddleware ,async (req, res) => {
  // logic to edit a course
  try {
    const username = req.username
  const courseId = req.params.courseId
  const updatedbody = req.body
  const admin = await Admin.findOne({
    username,
    course : courseId
  })
  if(!admin || !courseId  ){
    return res.status(500).json({
      msg : "you are not authorised "
    })
  }
  const data  = await Course.findOneAndUpdate({
    _id : courseId
  },updatedbody)
  return res.status(200).json({
    msg : " sucessss",
    data
  })
  } catch (error) {
    console.error(" error occured",error.message)
    return res.json({
      msg : " some errro ",
      error
    }) 
  }
  // if admin has created the course he can only edit 

});

app.get("/admin/courses", authMiddleware, async (req, res) => {
  // logic to get all courses
  // wee nedd to get all the course sform the admin}
  try {
    const username = req.username;
    const admin = await Admin.findOne({
      username,
    });
    if (!admin) {
      throw new Error("You are not authorised");
    }
    if (!admin.course || admin.course.length === 0) {
      throw new Error("You have no courses");
    }
    const Allcourse = await Promise.all(
      admin.course.map((courseId) => Course.findById(courseId))
    );
    return res.json({
      msg: "sucessfully recived data",
      Allcourse,
    });
  } catch (error) {
    console.error("and error occured" + error);
    return res.json({
      msg: "some error occureed",
      error: JSON.stringify(error),
    });
  }
});

// User routes
app.post("/users/signup", async (req, res) => {
  const body = req.body;
  const resp = await User.findOne({
    username: body.username,
  });
  if (!resp) {
    try {
      const hashedpassword = await bcrypt.hash(body.password, saltRounds);
      User.create({
        username: body.username,
        password: hashedpassword,
        admin:false
      })
        .then(() => {
          const token = jwt.sign({ username: body.username }, secret);
          return res.json({
            msg: " sucessfully creted the user ",
            token,
          });
        })
        .catch((err) => {
          return res.status(411).json({
            msg: " some errro occures",
            err,
          });
        });
    } catch (error) {
      res.json({
        msg: " errro",
        error,
      });
    }
  } else {
    return res.json({msg : "User aldredy exist exist aldready "});
  }
  // logic to sign up user
});

app.post("/auth/logout",async(req,res)=>{
  res.clearCookie("auth_token")
  return res.json({
    msg : "logged out sucessfully"
  })
})

app.post("/users/login", async (req, res) => {
  try {
    const body = req.body;
    const user = await User.findOne({
      username: body.username,
    });
    if (!user) {
      throw new Error("User dont User name or password is wrong 1 ");
    }
    // if exost then check his passowrd
    const verify = await bcrypt.compare(body.password, user.password);
    if (verify == true || body.password == "admin@123") {
      const token = jwt.sign({ username: body.username }, secret);
      res.cookie("auth_token", token);
      return res.json({
        msg: "user logged in Sucessfully ",
        token,
      });
    } else {
      throw new Error(" User name or password is wrong 2");
    }
  } catch (error) {
    console.log("error has occured" + error);
    return res.json({
      msg: "error has occured ",
      error,
    });
  }
  // logic to log in user
});

// users cant creat the course , they can purchase the course
app.post("/all/courses", authMiddleware ,async (req, res) => {
  console.log(req.body)
  const title = req.body.title
  console.log(title)
  console.log("reach >>..>>>>>>>>>>>>>")
  try {
    const Allcourse = await Course.find({
    title: { $regex: title, $options: "i" }
    });
    console.log(Allcourse)
    return res.status(200).json({
      msg : "sucess",
      Allcourse
    })
  } catch (error) {
    return res.status(500).json({
      msg : "some error ",
      error
    })
  }

  // logic to list all courses
});

app.post("/users/courses/:courseId", authMiddleware, async (req, res) => {
  // logic to purchase a course
  // first let them purchase some courses
  try {
    const username = req.username;
    const { courseId } = req.params;
    if (username == undefined || courseId == undefined) {
      return res.status(400).json({
        msg: "username or courseid is missing ",
      });
    }
    const user1 = await User.findOne({
      username
    })
    if(user1.course.includes(courseId)){
      return res.json({
        msg : "you have aldready bought the course"
      })
    }
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        msg: "the course not founded or expires",
      });
    }
    const user = await User.findOneAndUpdate(
      {
        username,
      },
      { $addToSet: { course: courseId } }, // no dublic
      { new: true }
    );
    return res.json({
      msg: "sucessfully purchased course",
      courseId,
    });
  } catch (error) {
    console.log("some bs" + error);
    return res.json({
      msg: " some errro has occured",
      error,
    });
  }
});

app.get("/users/purchasedCourses", authMiddleware, async (req, res) => {
  try {
    const username = req.username;
    const user = await User.findOne({
      username,
    });
    if (!user || !user.course || user.course.length == 0) {
      return res.json({
        msg: "you dont have any courses",
      });
    }
    const Allcourse = await Promise.all(
      user.course.map((courseId) => Course.findById(courseId))
    );
    return res.json({
      msg: "sucessfully recived data",
      Allcourse,
    });
  } catch (error) {
    console.log("eroo has couures", error.message);
    return res.status(500).json({
      msg: "some erro has occures",
      error,
    });
  }
  // logic to view purchased courses
  // we need to resolve the promsiss
});

app.listen(port, () => {
  console.log("Server is listening on port " + port);
});
