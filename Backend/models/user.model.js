import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim: true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
    },
    password:{
        type:String,
        required:true,
        minLength: 6
    },
    slug:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        lowercase:true
    },
    businessName:{
        type:String,
        required:true,
        trim:true
    },
    businessDescription:{
        type:String,
        required:true,
        trim:true,
    },
    businessTheme:{
        type:String,
        enum:["emerald","business","modern","vogue","minimal","elegant","classic","luxurious"],
        default:"modern",
        required:true
    },
    brandAccent:{
        type:String,
        required:true,
        default:"blue",
    },
    timeZone:{
        type:String,
        default: "Asia/Kolkata"
    },
    googleRefreshToken:{
        type:String,
        default: '',
        required:true
    },
    googleCalendraConnected:{
        type:Boolean,
        default:false,
    },
    googleCalendraId:{
        type:String,
        default: 'primary',
    },
    payoutDetails:{
        accountHolderName:{
            type:String,
            default:'',
            trim: true
        },
        bankName:{
            type:String,
            default:'',
            trim: true
        },
        IFSC:{
            type:String,
            default:'',
            trim: true
        },
        accountNumberLast4:{
            type:String,
            default:'',
            trim: true
        },
        upiId:{
            type:String,
            default: '',
            trim: true
        },
        isComplete:{
            type:Boolean,
            default: false
        },
        updateAt:{
            type:Date,
            default: Date.now
        }
    }
},{
    timestamps: true
});

const User = mongoose.model("User", userSchema);
export default User;