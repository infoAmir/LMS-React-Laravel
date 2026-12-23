import React from "react";
import Layout from "../common/Layout";
import UserSidebar from "../common/UserSidebar";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { apiURL, token } from "../common/config";
import toast from "react-hot-toast";
import MyCourses from "../account/MyCourses";

const CreateCourses = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    await fetch(`${apiURL}/store`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((result) => {
        console.log(result);
        if (result.status == 200) {
          toast.success(result.message);
          navigate(`/account/courses/edit/${result.data.id}`);
        } else {
          toast.error(result.message);
        }
      });
  };

  return (
    <Layout>
      <section className="section-4">
        <div className="container pb-5 pt-3">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/account">Account</Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Create Course
              </li>
            </ol>
          </nav>
          <div className="row">
            <div className="col-md-12 mt-5 mb-3">
              <div className="d-flex justify-content-between">
                <h2 className="h4 mb-0 pb-0">Create Course</h2>
              </div>
            </div>
            <div className="col-lg-3 account-sidebar">
              <UserSidebar />
            </div>
            <div className="col-lg-9">
              <div className="d-flex justify-content-end">
                <Link
                  to="/account/courses/create"
                  type="button"
                  className="btn btn-sm btn-primary"
                >
                  Back
                </Link>
              </div>
              <div className="row">
               
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="card border-0 shadow-lg">
                    <div className="card-body p-4">
                      <div className="mb-3">
                        <label htmlFor="title">Title</label>

                        <input
                          type="text"
                          {...register("title", {
                            required: "This field is Required",
                          })}
                          className={`form-control ${errors.title && "is-invalid"}`}
                          placeholder="Course Title"
                        />
                        {errors.title && (
                          <p className="invalid-feedback">
                            {errors.title.message}
                          </p>
                        )}
                      </div>
                      <button type="submit" className="btn btn-sm btn-primary">
                        Save
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CreateCourses;
