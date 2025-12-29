import React from 'react';

const Blog = () => {
    return (
        <div>
            <div className='text-center py-5'>
                <h2 className='text-4xl my-10 font-bold'>Blogs</h2>
                <p className='text-[#0f0f0f85]'>Let's explore some basic concept that will make you a good developer</p>
            </div>
            <div className='space-y-5 mb-6'>
                <div tabIndex={0} className="collapse collapse-arrow bg-base-100 border-base-300 border">
                    <div className="collapse-title font-semibold">What is useState and how does it work in React?</div>
                    <div className="collapse-content text-sm">
                        In React, useState is a Hook that allows you to add state to functional components. Before Hooks were introduced, you had to use class components to manage state. Now, useState is the primary way to handle data that changes over time within a component.
                    </div>
                </div>
                <div tabIndex={0} className="collapse collapse-arrow bg-base-100 border-base-300 border">
                    <div className="collapse-title font-semibold">What is the purpose of useEffect in React</div>
                    <div className="collapse-content text-sm">
                        useEffect is for handling side effects in your components.
                    </div>
                </div>
                <div tabIndex={0} className="collapse collapse-arrow bg-base-100 border-base-300 border">
                    <div className="collapse-title font-semibold">What is a custom hook in React and when should you use one?</div>
                    <div className="collapse-content text-sm">
                        Use a custom hook whenever you find yourself writing the same logic in multiple components.
                    </div>
                </div>
                <div tabIndex={0} className="collapse collapse-arrow bg-base-100 border-base-300 border">
                    <div className="collapse-title font-semibold">Difference about controlled and uncontrolled component? which one is better</div>
                    <div className="collapse-content text-sm">
                        The primary difference between controlled and uncontrolled components in React lies in who manages the data. In a controlled component, the data is handled by the React component state, while in an uncontrolled component, the data is handled by the DOM itself.
                    </div>
                </div>
                <div tabIndex={0} className="collapse collapse-arrow bg-base-100 border-base-300 border">
                    <div className="collapse-title font-semibold">Tell us Something about useFormStatus()?</div>
                    <div className="collapse-content text-sm">
                        useFormStatus is a React Hook that gives you the status of a parent form submission. It is most commonly used to show a loading state (like a spinner or disabling a button) while a Server Action is running.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Blog;