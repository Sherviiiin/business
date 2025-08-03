const express = require('express');
const router = express.Router();
const controller = require('../../../3adapters/commonImports.js');

// مسیرها
router.delete('/delete-comment', (req, res) => controller.deleteOneComment(req, res));             //DONE

router.post('/new-comment', (req, res) => controller.createComment(req, res));                     //DONE
router.post('/new-rate', (req, res) => controller.createRate(req, res));                           //DONE
router.post('/new-view', (req, res) => controller.createView(req, res));                           //DONE
router.post('/new-save', (req, res) => controller.createSave(req, res));                           //DONE

router.get('/business-activities', (req, res) => controller.getOneBusinessActivities(req, res));   //DONE
router.get('/user-activities', (req, res) => controller.getOneUserActivities(req, res));           //DONE
router.get('/business-page-interactions', (req, res) => controller.getOneBusinessPageInteractions(req, res));  //DONE

// comment-core/business-page-interactions

// Swagger API documentation
// ------------------------------------------------------------------------- /comment-core/new-comment
/**
 * @swagger
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *
 * /comment-core/new-comment:
 *   post:
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Comment Core APIs
 *     summary: ثبت کامنت جدید
 *     description: این اندپوینت یک کامنت جدید در صفحه یک بیزینس ایجاد می کند.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               business_id:
 *                 type: integer
 *               comment_by_roll:
 *                 type: string
 *               commenter_id:
 *                 type: integer
 *               reply_on_roll:
 *                 type: string
 *               reply_on_id:
 *                 type: integer
 *               comment_text:
 *                 type: string
 *     responses:
 *       200:
 *         description: ثبت کامنت موفق
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       400:
 *         description: درخواست نادرست
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       500:
 *         description: خطای سرور
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 */
// ------------------------------------------------------------------------- /comment-core/new-rate
/**
 * @swagger
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *
 * /comment-core/new-rate:
 *   post:
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Comment Core APIs
 *     summary: ثبت امتیاز جدید
 *     description: این اندپوینت یک امتیاز جدید برای یک بیزینس ایجاد می کند.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user_id:
 *                 type: integer
 *               business_id:
 *                 type: integer
 *               rate:
 *                 type: integer
 *     responses:
 *       200:
 *         description: ثبت امتیاز موفق
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       400:
 *         description: درخواست نادرست
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       500:
 *         description: خطای سرور
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 */
// ------------------------------------------------------------------------- /comment-core/new-view
/**
 * @swagger
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *
 * /comment-core/new-view:
 *   post:
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Comment Core APIs
 *     summary: ثبت عمل مشاهده جدید
 *     description: این اندپوینت یک عمل مشاهده جدید برای یک بیزینس ایجاد می کند.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user_id:
 *                 type: integer
 *               business_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: ثبت عمل مشاهده موفق
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       400:
 *         description: درخواست نادرست
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       500:
 *         description: خطای سرور
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 */
// ------------------------------------------------------------------------- /comment-core/new-save
/**
 * @swagger
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *
 * /comment-core/new-save:
 *   post:
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Comment Core APIs
 *     summary: ثبت عمل سیو جدید
 *     description: این اندپوینت یک عمل سیو جدید برای یک بیزینس ایجاد می کند.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user_id:
 *                 type: integer
 *               business_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: ثبت عمل سیو موفق
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       400:
 *         description: درخواست نادرست
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       500:
 *         description: خطای سرور
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 */
// ------------------------------------------------------------------------- /comment-core/business-activities
/**
 * @swagger
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *
 * /comment-core/business-activities:
 *   get:
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Comment Core APIs
 *     summary: دریافت فعالیت های ثبت شده توسط یک بیزینس - کامنت ها
 *     description: این اندپوینت فعالیت های ثبت شده توسط یک بیزینس را دریافت می کند.
 *     parameters:
 *       - in: query
 *         name: business_id
 *         schema:
 *           type: integer
 *         required: true
 *         description: شناسه بیزینس
 *     responses:
 *       200:
 *         description: دریافت فعالیت های ثبت شده موفق
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       comment_id:
 *                         type: integer
 *                       business_id:
 *                         type: integer
 *                       comment_by_roll:
 *                         type: string
 *                       commenter_id:
 *                         type: integer
 *                       reply_on_roll:
 *                         type: string
 *                         nullable: true
 *                       reply_on_id:
 *                         type: integer
 *                         nullable: true
 *                       comment_date:
 *                         type: string
 *                         format: date-time
 *                       comment_text:
 *                         type: string
 *       400:
 *         description: درخواست نادرست
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       500:
 *         description: خطای سرور
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 */
// ------------------------------------------------------------------------- /comment-core/user-activities
/**
 * @swagger
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *
 * /comment-core/user-activities:
 *   get:
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Comment Core APIs
 *     summary: دریافت فعالیت های ثبت شده توسط یک کاربر
 *     description: این اندپوینت فعالیت های ثبت شده توسط یک کاربر را دریافت می کند.
 *     parameters:
 *       - in: query
 *         name: user_id
 *         schema:
 *           type: integer
 *         required: true
 *         description: شناسه کاربر
 *     responses:
 *       200:
 *         description: دریافت فعالیت های ثبت شده موفق
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: object
 *                   properties:
 *                     user_comments:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           comment_id:
 *                             type: integer
 *                           business_id:
 *                             type: integer
 *                           comment_by_roll:
 *                             type: string
 *                           commenter_id:
 *                             type: integer
 *                           reply_on_roll:
 *                             type: string
 *                             nullable: true
 *                           reply_on_id:
 *                             type: integer
 *                             nullable: true
 *                           comment_date:
 *                             type: string
 *                             format: date-time
 *                           comment_text:
 *                             type: string
 *                     user_rates:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           rate_id:
 *                             type: integer
 *                           user_id:
 *                             type: integer
 *                           business_id:
 *                             type: integer
 *                           rate:
 *                             type: integer
 *                           rate_date:
 *                             type: string
 *                             format: date-time
 *                     user_views:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           view_id:
 *                             type: integer
 *                           user_id:
 *                             type: integer
 *                           business_id:
 *                             type: integer
 *                     user_saves:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           save_id:
 *                             type: integer
 *                           user_id:
 *                             type: integer
 *                           business_id:
 *                             type: integer
 *       400:
 *         description: درخواست نادرست
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       500:
 *         description: خطای سرور
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 */
// ------------------------------------------------------------------------- /comment-core/business-page-interactions
/**
 * @swagger
 * /comment-core/business-page-interactions:
 *   get:
 *     tags:
 *       - Comment Core APIs
 *     summary: دریافت فعالیت های ثبت شده توسط کاربران در صفحه یک بیزینس
 *     description: این اندپوینت فعالیت های ثبت شده توسط کاربران در صفحه یک بیزینس را دریافت می کند.
 *     parameters:
 *       - in: query
 *         name: business_id
 *         schema:
 *           type: integer
 *         required: true
 *         description: شناسه بیزینس
 *     responses:
 *       200:
 *         description: دریافت فعالیت های ثبت شده موفق
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: object
 *                   properties:
 *                     business_comments:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           comment_id:
 *                             type: integer
 *                           business_id:
 *                             type: integer
 *                           comment_by_roll:
 *                             type: string
 *                           commenter_id:
 *                             type: integer
 *                           reply_on_roll:
 *                             type: string
 *                             nullable: true
 *                           reply_on_id:
 *                             type: integer
 *                             nullable: true
 *                           comment_date:
 *                             type: string
 *                             format: date-time
 *                           comment_text:
 *                             type: string
 *                     business_rates:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           rate_id:
 *                             type: integer
 *                           user_id:
 *                             type: integer
 *                           business_id:
 *                             type: integer
 *                           rate:
 *                             type: integer
 *                           rate_date:
 *                             type: string
 *                             format: date-time
 *       400:
 *         description: درخواست نادرست
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       500:
 *         description: خطای سرور
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 */
// ------------------------------------------------------------------------- /comment-core/delete-comment
/**
 * @swagger
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *
 * /comment-core/delete-comment:
 *   delete:
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Comment Core APIs
 *     summary: حذف یک کامنت
 *     description: این اندپوینت یک کامنت را حذف می کند.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               comment_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: حذف کامنت موفق
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       400:
 *         description: درخواست نادرست
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       500:
 *         description: خطای سرور
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 */













module.exports = router;