create DATABASE twitterrb;
use twitterrb;

/*------------------tablas--------------------------------*/
CREATE TABLE Usuario (
    Id_usuario INT(10) NOT NULL AUTO_INCREMENT,
    name VARCHAR(30) NOT NULL,
    handle VARCHAR(30) NOT NULL,
    email VARCHAR(50) NOT NULL,
    password VARCHAR(50) NOT NULL,
    PRIMARY KEY (Id_usuario)
);

CREATE TABLE post (
    Id_post INT(6) NOT NULL AUTO_INCREMENT,
    UsuarioId_usuario INT(10) NOT NULL,
    Descripcion VARCHAR(50) NOT NULL,
    Fecha DATE NOT NULL,
    PRIMARY KEY (Id_post),
    CONSTRAINT FKpost357579 FOREIGN KEY (UsuarioId_usuario)
        REFERENCES Usuario (Id_usuario)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);
/*------------------ajustes----------------------*/
drop table Usuario ;
SET FOREIGN_KEY_CHECKS = 0;

SET FOREIGN_KEY_CHECKS = 1;

INSERT INTO Usuario (name, handle, email, password) VALUES ('fadf', 'dsfa', 'fad@fads', '1233')

