// local do arquivo: ./modules/user/user.js
// definicao da tabela 'users'

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const User = sequelize.define(
    'User',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        email:{
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true
            }
        },
        username: {
            type: DataTypes.STRING(70),
            allowNull: false,
            unique: true,
        },
        password: {
            type: DataTypes.STRING(),
            allowNull: false
        },

        fullName: {
            type: DataTypes.STRING(255),
            allowNull: true
        }, 
        bio: {
            type: DataTypes.STRING(255),
            allowNull: true
        },
        profilePicture: {
            type: DataTypes.STRING,
            allowNull: true
        }
    },
    {
        timestamps: true,
        tableName: 'users'
    }
);

module.exports = User;