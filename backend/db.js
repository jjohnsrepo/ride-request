import { Sequelize, DataTypes} from 'sequelize';

export  const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: 'ride-share.db',
    logging: false,
});

export const User = sequelize.define('user', {
    username: { type: DataTypes.STRING, allowNull: false, unique: true },
    email: { type: DataTypes.STRING,  allowNull: false, unique: true },
    passwordHash: { type: DataTypes.STRING, allowNull: false },

}, {
    tableName: 'users',
    timestamps: true,
})

export const Post = sequelize.define( 'posts', {
    start_location: { type: DataTypes.STRING, allowNull: false},
    end_location: { type: DataTypes.STRING, allowNull: false },
    body: { type: DataTypes.STRING, allowNull: false},
    status: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false},
    }, {
    tableName: 'posts',
    timestamps: true,
    }
)

export const Comment = sequelize.define('comments', {
    body: { type: DataTypes.STRING, allowNull: false},
}, {
    tableName: 'comments',
    timestamps: true,
})

// Posts to User
User.hasMany(Post,{foreignKey:{name: 'userId', allowNull: false }, as : 'posts' })
Post.belongsTo(User,{foreignKey:{name: 'userId', allowNull: false }, as: 'user'})

// Comments to Post
Post.hasMany(Comment,{foreignKey:{name: 'postId', allowNull: false }, as : 'comments' })
Comment.belongsTo(Post,{foreignKey:{name: 'postId', allowNull: false }, as: 'post'})

// Comments to User
User.hasMany(Comment,{foreignKey:{name: 'userId', allowNull: false }, as : 'comments' })
Comment.belongsTo(User,{foreignKey:{name: 'userId', allowNull: false }, as: 'user'})

