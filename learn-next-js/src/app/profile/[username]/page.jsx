import React from 'react'

const Dynamic = async ({ params }) => {
    const { username } = await params;

    return (
        <div>
            Dynamic profile page of {username}
        </div>
    );
};

export default Dynamic;