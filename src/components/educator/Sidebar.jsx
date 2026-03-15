import React from "react";
import { assets } from "../../assets/assets";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
	return (
		<div className="w-64 border-r border-gray-200 bg-slate-50 p-4">
			<div className="mb-6 flex items-center gap-3">
				<img src={assets.logo} alt="logo" className="w-24" />
				<p className="text-sm font-medium text-slate-600">Educator Panel</p>
			</div>
			<div className="flex flex-col gap-2">
				<NavLink to="/educator" end className="rounded-md px-3 py-2 hover:bg-slate-200">
					Dashboard
				</NavLink>
				<NavLink to="/educator/add-course" className="rounded-md px-3 py-2 hover:bg-slate-200">
					Add Course
				</NavLink>
				<NavLink to="/educator/my-courses" className="rounded-md px-3 py-2 hover:bg-slate-200">
					My Courses
				</NavLink>
				<NavLink to="/educator/student-enrolled" className="rounded-md px-3 py-2 hover:bg-slate-200">
					Students Enrolled
				</NavLink>
			</div>
		</div>
	);
};

export default Sidebar;
